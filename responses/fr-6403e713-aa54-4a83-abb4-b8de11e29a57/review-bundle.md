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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at 81f67893087b46c3f74915530f9c5ea3d0165f72"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at 81f67893087b46c3f74915530f9c5ea3d0165f72"
 }
]
```

## lk-12652118-1aff-4fa8-9e1b-4f04c856b794

- inputSha256: `74b574bc00a29980103d8f8819f41f81a4eedc38a41d3766a5b1604512acd7c6`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-e1cd8d157d07028de53eb471 (context), collective-agreements-act-1968/p-530ea54b11f6643ccc3e97ba (cited), collective-agreements-act-1968/p-efcec0a5b4db6b97220a8525 (cited), collective-agreements-act-1968/p-38cb683633aaf950490c6a30 (context), collective-agreements-act-1968/p-cdcdc9510a9f15292356821d (cited), collective-agreements-act-1968/p-aba415ca1957992a5d72648b (context), collective-agreements-act-1968/p-030e086aa4f160e3ef49e505 (context), covid-special-powers-royal-decree-37-2020-06-24/p-9344947563e4845dbc5b0c89 (context), covid-special-powers-royal-decree-37-2020-06-24/p-3215b855d22a21086d7a89b0 (cited), covid-special-powers-royal-decree-37-2020-06-24/p-d81f25de40af1b367a7bf2e7 (cited), covid-special-powers-royal-decree-37-2020-06-24/p-96ea894101cc6f78585cbc09 (context), covid-special-powers-royal-decree-37-2020-06-24/p-d41d5a40ee11e97f4dc21353 (context), covid-special-powers-royal-decree-37-2020-06-24/p-31d55f2f1ae876178c014477 (cited), covid-special-powers-royal-decree-37-2020-06-24/p-08c7da353ea7e75e12b7b8b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12652118-1aff-4fa8-9e1b-4f04c856b794","kind":"threshold","title":"Joint committees and subcommittees: quorum of half of each side, or one member per organisation if all organisations agree and the chair so decides; decisions by the representatives only, unanimously among those present (Act of 5 December 1968, arts. 39, 47 and 48)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"De paritaire comités en subcomités beraadslagen en beslissen alleen dan geldig, wanneer ten minste de helft van de gewone of plaatsvervangende leden die de werkgevers vertegenwoordigen, en de helft van de gewone of plaatsvervangende leden die de werknemers vertegenwoordigen, aanwezig zijn."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-cdcdc9510a9f15292356821d","quote":"De paritaire comités en subcomités zijn samengesteld uit :\n1. een voorzitter en een ondervoorzitter;\n2. een gelijk aantal vertegenwoordigers van werkgeversorganisaties en van werknemersorganisaties;\n3. twee of meer secretarissen."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"Alleen de bij artikel 39, 2, bedoelde leden hebben een beslissende stem."},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"De beslissingen worden genomen bij eenparigheid van stemmen van de aanwezige leden, tenzij een bijzondere wet het anders bepaald."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-efcec0a5b4db6b97220a8525","quote":"De plaatsvervangende leden kunnen alleen zitting hebben ter vervanging van de gewone leden, die verhinderd zijn."},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"Mits akkoord van alle organisaties bij de aanvang van de vergadering en op basis van een beslissing van de voorzitter kunnen de leden van de paritaire comités en subcomités ook geldig beraadslagen en beslissen, wanneer minstens één gewoon of plaatsvervangend lid van elke organisatie die de werkgevers vertegenwoordigt en één gewoon of plaatsvervangend lid van elke organisatie die de werknemers vertegenwoordigt, aanwezig is, ongeacht het aantal aanwezige gewone of plaatsvervangende leden."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"(1)<KB 37 2020-06-24/10, art. 3, 030; Inwerkingtreding : 03-07-2020>"},{"id":"e8","sourceId":"covid-special-powers-royal-decree-37-2020-06-24","passageId":"p-3215b855d22a21086d7a89b0","quote":"Artikel 47 van dezelfde wet wordt vervangen als volgt :"},{"id":"e9","sourceId":"covid-special-powers-royal-decree-37-2020-06-24","passageId":"p-d81f25de40af1b367a7bf2e7","quote":"met uitzondering van artikel 3, dat in werking treedt op de dag waarop dit besluit in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e10","sourceId":"covid-special-powers-royal-decree-37-2020-06-24","passageId":"p-31d55f2f1ae876178c014477","quote":"Wijziging(en)\nWet van 24-12-2020 gepubliceerd op 15-01-2021\nGewijzigd artikel :BEVESTIGING"}],"actor":{"text":"Joint committees and joint subcommittees, and in the vote only their members who represent employers' organisations and workers' organisations (art. 39, 2).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Deliberate and decide validly only when at least half of the ordinary or substitute members representing the employers and half of the ordinary or substitute members representing the workers are present. Only the representatives of the employers' and workers' organisations have a deciding vote, so not the chair, the vice-chair or the secretaries. Decisions are taken by unanimous vote of the members present.","evidenceIds":["e1","e3","e4","e2"]},"conditions":[{"text":"Substitute members may sit only to replace ordinary members who are prevented from attending (art. 48).","evidenceIds":["e5"]}],"exceptions":[{"text":"Reduced presence: if all organisations agree at the start of the meeting and the chair so decides, it is enough that at least one ordinary or substitute member of each organisation representing the employers and one of each organisation representing the workers is present, whatever the number of members present.","evidenceIds":["e6"]},{"text":"Unanimity does not apply where a special law provides otherwise.","evidenceIds":["e4"]}],"timing":[{"text":"The present art. 47 was inserted by special powers decree no. 37 of 24 June 2020 (art. 3), in force on the day of its publication (art. 4), which the consolidation dates to 3 July 2020. The archived text of the decree gives no end date for art. 3 and notes its confirmation by the Act of 24 December 2020.","evidenceIds":["e7","e8","e9","e10"]}],"quantities":[{"text":"At least half of each side; under the reduced presence at least one member of each organisation.","evidenceIds":["e1","e6"]}],"limitations":["Read from the Justel consolidated text of the Act of 5 December 1968 as updated to 27 January 2023 and from the archived text of special powers decree no. 37. Later amendments of arts. 39, 47 and 48 stay UNKNOWN.","Which special laws set another voting rule was not examined and stays UNKNOWN. The confirming Act of 24 December 2020 was not read; only the note on it in the text of decree no. 37.","Internal procedure of joint bodies. It creates no duty for an individual construction company.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912

- inputSha256: `f8bf504b540115c26def13de8e48a71ef954ad1f754550fc89bf18f568dd9870`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-6c6820da51515252faf89b69 (context), collective-agreements-act-1968/p-8462a02d0ef836167a2befdd (cited), collective-agreements-act-1968/p-dd2d9e3842ad989d3b7346ad (context), collective-agreements-act-1968/p-03e4b22bcc9d54648c854b1d (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (cited), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), national-labour-council-act-1952-05-29/p-cc3306a3303c20a4d31cd4b4 (context), national-labour-council-act-1952-05-29/p-7c9606bc6dd370d46853c2f3 (cited), national-labour-council-act-1952-05-29/p-17a04ae46ea15e2ec0c849ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912","kind":"obligation","title":"A collective agreement in a joint body must be concluded by all organisations represented in it; in the National Labour Council organisations representing at least 90% of the members on each side are enough (Act of 5 December 1968, art. 24; Act of 29 May 1952, art. 5bis)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-8462a02d0ef836167a2befdd","quote":"3. paritair orgaan : de Nationale Arbeidsraad, de paritaire comités en de paritaire subcomités;"},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-a7c2d9a5af38a3a91bca6f70","quote":"moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-a7c2d9a5af38a3a91bca6f70","quote":"Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad"},{"id":"e4","sourceId":"national-labour-council-act-1952-05-29","passageId":"p-7c9606bc6dd370d46853c2f3","quote":"In afwijking van artikel 24 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités kunnen de collectieve arbeidsovereenkomsten in de Nationale Arbeidsraad worden gesloten door de organisaties die vertegenwoordigd zijn door minstens 90 % van de leden die de werkgevers vertegenwoordigen en minstens 90 % van de leden die de werknemers vertegenwoordigen."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-a7c2d9a5af38a3a91bca6f70","quote":"(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>"},{"id":"e6","sourceId":"national-labour-council-act-1952-05-29","passageId":"p-7c9606bc6dd370d46853c2f3","quote":"(1)<W 2009-12-30/01, art. 92, 003; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"The employers' and workers' organisations represented in a joint body: the National Labour Council, a joint committee or a joint subcommittee (art. 1, 3).","evidenceIds":["e1","e2"]},"action":{"text":"To conclude a collective agreement in a joint body, all organisations represented in that body must conclude it.","evidenceIds":["e2"]},"exceptions":[{"text":"National Labour Council only: by derogation from art. 24, agreements can be concluded there by the organisations represented by at least 90% of the members who represent the employers and at least 90% of the members who represent the workers (Act of 29 May 1952, art. 5bis, third paragraph). Both percentages must be reached. The derogation does not cover joint committees and subcommittees.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Both the present art. 24 and the derogation apply from 1 January 2010 (Act of 30 December 2009, arts. 95 and 92).","evidenceIds":["e5","e6"]}],"quantities":[{"text":"At least 90% of the employers' members and at least 90% of the workers' members, in the National Labour Council.","evidenceIds":["e4"]}],"limitations":["Read from the Justel consolidated texts of the Act of 5 December 1968 (updated to 27 January 2023) and of the Act of 29 May 1952. Later amendments stay UNKNOWN. The amending Act of 30 December 2009 itself was not read.","The rule addresses the organisations. For a construction company it only bears on whether a sector agreement of its joint committee was validly concluded; it creates no duty for the company.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-7abe16ad-12d3-4320-8957-8c57b8fde550

- inputSha256: `fa1107cdbdcbeccef49c2c574cd67b3f708e255f9049e931a3491decfb6e5716`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-4c9f2d89aa0822ffe7376690 (cited), royal-decree-2007-12-27-gazette/p-1970196a4b92568123f0d381 (cited), royal-decree-2007-12-27-gazette/p-b4b412cdf72881d38420fedd (cited), royal-decree-2007-12-27-gazette/p-ba125c8a346a8813a4c243da (context), royal-decree-2007-12-27-gazette/p-1e042a3fb934e2d5665145cc (context), royal-decree-2007-12-27-gazette/p-36eec66f7039f2e84b3645d6 (context), royal-decree-2007-12-27-gazette/p-630755c4783a8d3868fec2d9 (cited), royal-decree-2007-12-27-gazette/p-7c945e4f62eed0315ba621c9 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context), royal-decree-2007-12-27/p-41af165001d1e59c1a43cf1a (context), royal-decree-2007-12-27/p-5e7b6fdc69fb80c7804dd495 (cited), royal-decree-2007-12-27/p-209820b78b043e864cdc7609 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7abe16ad-12d3-4320-8957-8c57b8fde550","kind":"obligation","title":"Historical (until 31 August 2012): to which registration commission an application for registration as a contractor was addressed (royal decree of 27 December 2007 as first published, art. 3, § 2)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1970196a4b92568123f0d381","quote":"Art. 3. § 1 . Pour être enregistré comme entrepreneur, une demande Art. 3. § 1. Om als aannemer te worden geregistreerd, moet door een\ndoit être introduite par un guichet d’entreprises visé à l’article 2, 7°, ondernemingsloket als bedoeld in artikel 2, 7°, van de wet van\nde la loi du 16 janvier 2003 portant création d’une Banque-Carrefour 16 januari 2003 tot oprichting van een Kruispuntbank van Onderne-\ndes Entreprises, modernisation du registre de commerce, création de mingen, tot modernisering van het handelsregister, tot oprichting van\nguichets-entreprises agréés et portant diverses dispositions, par le biais erkende ondernemingsloketten en houdende diverse bepalingen,\nde la plate-forme automatisée centrale, auprès d’une commission via het centraal informaticaplatform een aanvraag worden ingediend\nd’enregistrement visée à la section 5 ci-après et selon la distinction visée bij een in afdeling 5 hierna bedoelde registratiecommissie volgens het\nau § 2. in § 2 vermelde onderscheid."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b4b412cdf72881d38420fedd","quote":"§ 2. La demande d’enregistrement est adressée au président de la § 2. De aanvraag tot registratie wordt gericht tot de voorzitter van de\ncommission dans le ressort de laquelle : commissie van het gebied waar :\n- le demandeur a son domicile, s’il s’agit d’une personne physique; - de aanvrager zijn woonplaats heeft, wanneer het een natuurlijk\npersoon betreft;\n- le demandeur a son siège social, s’il s’agit d’une personne morale; - de aanvrager zijn maatschappelijke zetel heeft, wanneer het een\nrechtspersoon betreft;\n- le demandeur a son principal établissement, s’il s’agit d’une société - de aanvrager zijn voornaamste inrichting heeft, wanneer het een\nmomentanée ou d’une société interne; tijdelijke handelsvennootschap of een stille handelsvennootschap betreft;\n- un des associés a son domicile ou son siège social, s’il s’agit d’une - één van de vennoten zijn woonplaats of maatschappelijke zetel\nsociété de droit commun. heeft, wanneer het een maatschap betreft."},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b4b412cdf72881d38420fedd","quote":"En ce qui concerne le demandeur visé à l’article 2, § 5, la demande Wat de in artikel 2, § 5, bedoelde aanvrager betreft, moet de aanvraag\ndoit être adressée au président de la commission d’enregistrement worden gericht tot de voorzitter van de centrale registratiecommissie.\ncentrale."},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-4c9f2d89aa0822ffe7376690","quote":"§ 5. Le demandeur qui n’a pas en Belgique son domicile, son siège § 5. De aanvrager die zijn woonplaats, zijn maatschappelijke zetel,\nsocial, son principal établissement ou son siège de direction ou zijn voornaamste inrichting of zijn zetel van bestuur of beheer niet in\nd’administration, doit élire domicile en Belgique pour autant qu’il n’ait België heeft, moet in België woonplaats kiezen voorzover hij geen\npas mandaté un guichet d’entreprises visé à l’article 2, 7°, de la loi du mandaat heeft verleend aan een ondernemingsloket als bedoeld in"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-630755c4783a8d3868fec2d9","quote":"Art. 32. Par dérogation à l’article 3, § 1er, et § 2, deuxième alinéa, Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de\nles entrepreneurs doivent remettre les demandes d’enregistrement aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde\ndirectement à la commission d’enregistrement compétente ou à la registratiecommissie of bij de centrale registratiecommissie indienen tot\ncommission centrale d’enregistrement jusqu’au dernier jour du trimes- en met de laatste dag van het trimester binnen hetwelk het in die\ntre durant lequel la plate-forme centrale automatisée mentionnée dans bepaling vermelde centraal informaticaplatform operationeel is gewor-\ncette disposition sera devenue opérationnelle. den."},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e7","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e8","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e9","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."},{"id":"e10","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, § 1, laatste lid, die\nqui ne sont applicables qu’aux demandes qui sont soumises à partir de slechts van toepassing zijn op de aanvragen die worden ingediend\nla date de la création de la commission centrale d’enregistrement visée vanaf de datum van oprichting van de centrale registratiecommissie als\nà l’article 9, § 1er, dernier alinéa."},{"id":"e11","sourceId":"royal-decree-2007-12-27","passageId":"p-5e7b6fdc69fb80c7804dd495","quote":"Voor de vleessector wordt de aannemer gelijkgesteld met de opdrachtgever."},{"id":"e12","sourceId":"royal-decree-2007-12-27","passageId":"p-5e7b6fdc69fb80c7804dd495","quote":"(1)<Hersteld bij KB 2015-12-16/09, art. 2, 008; Inwerkingtreding : 22-12-2015>"}],"actor":{"text":"An applicant for registration as a contractor.","evidenceIds":["e1","e2"]},"action":{"text":"Had to have the application addressed to the president of the commission of the area of: the domicile of a natural person; the registered office of a legal person; the principal establishment of a temporary or silent partnership; or the domicile or registered office of one of the partners of an ordinary partnership (\"maatschap\").","evidenceIds":["e2"]},"conditions":[{"text":"The application was filed by an enterprise counter through the central automated platform (art. 3, § 1).","evidenceIds":["e1"]}],"exceptions":[{"text":"An applicant under art. 2, § 5, that is one without a domicile, registered office, principal establishment or seat of management in Belgium, addressed it to the president of the central registration commission.","evidenceIds":["e3","e4"]},{"text":"Transitional rule (art. 32): until the last day of the quarter in which the central platform became operational, contractors had to file directly with the competent registration commission or with the central registration commission, by derogation from art. 3, § 1 and § 2, second paragraph.","evidenceIds":["e5"]}],"timing":[{"text":"Historical: art. 3 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e6","e7","e8","e9"]},{"text":"The rule for applicants under art. 2, § 5, applied only to applications filed from the creation of the central registration commission (art. 43).","evidenceIds":["e10"]},{"text":"The present art. 3 is another rule: it was restored from 22 December 2015 and treats the contractor as the principal in the meat sector.","evidenceIds":["e11","e12"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","The dates on which the central registration commission was created and the central platform became operational were not found and stay UNKNOWN.","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 3 was repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°). The art. 3 that was restored from 22 December 2015 is a different rule for the meat sector and is no successor."}}
```

## lk-9baf03d0-2562-420c-ad8c-7975094cdec9

- inputSha256: `b64775ab58827ed71f56b85cc0f7d97d17cdb6ba91a897ed17f7edb54587be5a`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-bfdb6a02625dc0f8e2a21399 (context), royal-decree-2007-12-27-gazette/p-cf73224791fa23401e836c4a (cited), royal-decree-2007-12-27-gazette/p-1d90a79dc6ea6073883c4dc6 (context), royal-decree-2007-12-27-gazette/p-3c85a0304bc33e64fc0911be (context), royal-decree-2007-12-27-gazette/p-5389eafb9fed0852c2824c93 (cited), royal-decree-2007-12-27-gazette/p-78f66be892dbd91170cfacaf (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context), royal-decree-2007-12-27/p-5eb7ac79d1652da70fb81b89 (context), royal-decree-2007-12-27/p-e66fe06fdaeab2b70c6c0a6d (cited), royal-decree-2007-12-27/p-589fa99b71948c71da8ea551 (cited), royal-decree-2007-12-27/p-01d0268de2b5560e05ca3ee9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9baf03d0-2562-420c-ad8c-7975094cdec9","kind":"definition","title":"Historical (until 31 August 2012): the activities covered by art. 400, 1°, of the Income Tax Code 1992 and art. 30bis, § 1, 1°, of the Act of 27 June 1969 were those of art. 20, § 2, of VAT royal decree no. 1 (royal decree of 27 December 2007 as first published, art. 1)","actor":{"text":"The provision addressed no person; it defined activities for those who applied art. 400, 1°, of the Income Tax Code 1992 and art. 30bis, § 1, 1°, of the Act of 27 June 1969.","evidenceIds":["e1"]},"action":{"text":"Defined the activities meant in those two provisions as the activities listed in art. 20, § 2, of royal decree no. 1 of 29 December 1992 on the payment of value added tax.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 38 set art. 1 aside for art. 30bis, § 7, of the Act of 27 June 1969: from 1 January 2008 to 31 May 2009 the activities there were those within the scope of the joint committee for the construction industry.","evidenceIds":["e2"]}],"timing":[{"text":"Historical: art. 1 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e3","e4","e5","e6"]},{"text":"A different art. 1 applies from 1 September 2013. It concerns only guarding and surveillance services.","evidenceIds":["e7","e8"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","The wording of art. 20, § 2, of VAT royal decree no. 1 in the years 2008 to 2012 was not read and stays UNKNOWN.","For present questions use the statutes. Art. 30bis, § 1, 1°, a), of the Act of 27 June 1969 (archived as social-security-act-1969, passage p-e912ae67d2080c9e4ec2ce1c) also covers the supply of ready-mixed concrete and excludes a list of agricultural activities, so it is wider and narrower than the old reference.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-cf73224791fa23401e836c4a","quote":"Article 1 . Les activités visées à l’article 400, 1°, du Code des impôts Artikel 1. De in artikel 400, 1°, van het Wetboek van de inkomsten-\nsur les revenus 1992 et à l’article 30bis, § 1er, 1°, de la loi du 27 juin 1969 belastingen 1992 en in artikel 30bis, § 1, 1°, van de wet van 27 juni 1969\nrévisant l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale tot herziening van de besluitwet van 28 december 1944 betreffende de\ndes travailleurs, sont les activités visées à l’article 20, § 2, de l’arrêté maatschappelijke zekerheid der arbeiders, bedoelde werkzaamheden\nroyal n° 1 du 29 décembre 1992, relatif aux mesures tendant à assurer zijn de werkzaamheden die zijn vermeld in artikel 20, § 2, van het\nle paiement de la taxe sur la valeur ajoutée. koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de\nregeling voor de voldoening van de belasting over de toegevoegde\nwaarde."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-5389eafb9fed0852c2824c93","quote":"Art. 38. Par dérogation à l’article 1er, pour la période du 1er jan- Art. 38. In afwijking van artikel 1, zijn, voor de periode van\nvier 2008 au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la 1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in\nloi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant artikel 30bis, § 7 van de wet van 27 juni 1969 tot herziening van de\nla sécurité sociale des travailleurs, sont les activités relevant du champ besluitwet van 28 december 1944 betreffende de maatschappelijke\nd’application de la Commission paritaire de la construction. zekerheid der arbeiders, de werkzaamheden die onder de werkings-\nsfeer van het Paritair Comité voor het bouwbedrijf vallen."},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e4","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e5","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e6","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-e66fe06fdaeab2b70c6c0a6d","quote":"Voor de sector van de bewakings- en/of toezichtsdiensten zijn de"},{"id":"e8","sourceId":"royal-decree-2007-12-27","passageId":"p-589fa99b71948c71da8ea551","quote":"(1)<KB 2013-07-17/22, art. 3, 005; Inwerkingtreding : 01-09-2013>"}],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 1 was repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°). The art. 1 in force from 1 September 2013 concerns guarding and surveillance services and is no successor. The works are now defined in art. 30bis, § 1, of the Act of 27 June 1969 and in art. 53 of the recovery code."}}
```

## lk-aba498d3-c549-4a5c-9fc8-56987418936c

- inputSha256: `f5a04443ae42f36a14277b70c8ad6e825627bec85f48091cfd16e25f9afe89e4`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-4fe161cb23f125011cd3ef8b (context), constructiv-statutes-cao-2016/p-b748051207962f862a5d7edf (cited), constructiv-statutes-cao-2016/p-e570f880d89cfb7acc5468ff (context), constructiv-statutes-cao-2016/p-a7ef5072fb66553f3f0b209e (context), constructiv-statutes-cao-2016/p-07bbb4237d6e59c0e094eba1 (cited), constructiv-statutes-cao-2016/p-316692654d636892dbb41bb8 (context), annual-holidays-laws-1971/p-854a518a695a7dc0d9d63e83 (context), annual-holidays-laws-1971/p-236b7dc551bd03967a8ef356 (cited), annual-holidays-laws-1971/p-117e1743ebdb58517a591beb (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aba498d3-c549-4a5c-9fc8-56987418936c","kind":"reference","title":"Constructiv's share in financing statutory holiday pay follows the legal provisions, namely the conditional scheme of art. 65, § 2, of the holiday laws (statutes, arts. 4, § 3, 3°, and 11)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-b748051207962f862a5d7edf","quote":"Artikel 11. De tegemoetkoming van Building your Article 11. L'intervention de Building your Benefits\nBenefits, beoogd bij artikel 4 § 3, 3°, gebeurt telle que visée par l'article 4 § 3, 3° est faite\nconform de wettelijke bepalingen ter zake. conformément aux dispositions légales qui\nl'organisent."},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-07bbb4237d6e59c0e094eba1","quote":"3° een deel van het wettelijk vakantiegeld, zoals 3° d'une partie du pécule de vacances légal,\nbepaald in artikel 65, § 2 van het koninklijk comme prévu par l'article 65, § 2, de l'arrêté\nbesluit van 28 juni 1971 houdende aanpassing royal du 28 juin 1971 adaptant et coordonnant\nen coördinatie van de wetsbepalingen les dispositions légales relatives aux vacances\nbetreffende de jaarlijkse vakantie van de"},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"§ 2. De Koning kan beslissen dat het deel van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van voornoemde besluitwet van 28 december 1944 op de werkgevers die bijdrageplichtig zijn aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid niet toepasselijk is, wanneer de aan dat fonds verschuldigde bijdrage bestemd is voor de toekenning van het dubbel vakantiegeld voor de tweede vakantieweek, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek, het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek en het gewoon en dubbel vakantiegeld voor (de andere gelijkgestelde dagen dan de dagen ingevolge militieverplichtingen en staking)."},{"id":"e4","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"In dat geval stort het fonds voor bestaanszekerheid aan de instelling die belast is met het betalen van het vakantiegeld aan de werknemers die bij de aan dit fonds bijdrageplichtige werkgevers waren tewerkgesteld, het bedrag van de werkelijk geïnde bijdragen van het in het eerste lid bedoelde gedeelte van 10,27 %."},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail\ntreedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue\ngesloten voor onbepaalde duur. pour une durée indéterminée."},{"id":"e6","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse"},{"id":"e7","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"<W 2001-05-22/36, art. 8, 019; Inwerkingtreding : 01-01-2001>"},{"id":"e8","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"<KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>"}],"actor":{"text":"Constructiv, for its operation \"Building your Benefits\".","evidenceIds":["e1","e2"]},"action":{"text":"Its contribution to financing a part of the statutory holiday pay, as meant in art. 4, § 3, 3°, of the statutes, is made in accordance with the legal provisions that organise it. The statutes refer to art. 65, § 2, of the laws on annual holidays coordinated on 28 June 1971; they create no separate right to holiday pay.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Art. 65, § 2, is an enabling provision. The King may decide that the 10.27% part of the contribution does not apply to employers who must contribute to the subsistence-security fund for construction workers, when the contribution to that fund is meant for: double holiday pay for the second holiday week, ordinary and double holiday pay for the third and fourth weeks, and ordinary and double holiday pay for the assimilated days other than those for military duties and strike.","evidenceIds":["e3"]},{"text":"Only in that case does the fund pay the institution charged with paying holiday pay to the workers of those employers the amount of the contributions actually collected for that part of 10.27%.","evidenceIds":["e4"]}],"timing":[{"text":"The statutes in this wording apply from 1 October 2016 for an indefinite period (art. 5 of the agreement of 30 June 2016). The royal decree of 11 August 2017 made that agreement generally binding.","evidenceIds":["e5","e6"]},{"text":"Art. 65 has its present structure from 1 January 2001; the note of the consolidation dates the last change of § 2 to 1 January 2003.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"10.27% is the part of the annual contribution that art. 65, § 2, names.","evidenceIds":["e3"]}],"limitations":["Read from the deposited bilingual text of the PC 124 collective agreement of 30 June 2016 (134501/CO/124). The Dutch and French columns are interleaved in the quotations.","The archived agreement of 19 March 2026 (199672/CO/124) only adds a point to art. 4, § 1, of the statutes. Other changes to the statutes between 2016 and 2026 were not found in the archive and stay UNKNOWN.","The statutes call the holiday laws a royal decree of 28 June 1971. That decree coordinated the laws; art. 65 is read in the archived Justel consolidation of the coordinated laws.","Whether the King has used the power of art. 65, § 2, by which decree and from when, stays UNKNOWN. The rate that construction employers now owe also stays UNKNOWN. This record is no proof that the scheme is in operation.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED"}
```

## lk-b62565af-c28c-4a48-b851-2e046f0a3d83

- inputSha256: `430c6179a3532666615f75f11f0b99b1fa79819aae782a0071510e3fbb6fcd82`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-8ab81a58ecbbef32588927c8 (cited), royal-decree-2007-12-27-gazette/p-1c4f02a717c577e3790389c5 (cited), royal-decree-2007-12-27-gazette/p-c1389f33d91131c4ceb912d5 (context), royal-decree-2007-12-27-gazette/p-92e4333acd28048dc16af88c (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), social-affairs-various-provisions-act-2018-12-21/p-ea5f2c2593665d0818c15675 (context), social-affairs-various-provisions-act-2018-12-21/p-b5514dc807f32bfd18592e47 (cited), social-affairs-various-provisions-act-2018-12-21/p-19e6e3e29e0d8d0725a9f941 (cited), social-affairs-various-provisions-act-2018-12-21/p-22e0ec8992290ba1bcadcb59 (context), social-affairs-various-provisions-act-2018-12-21/p-d633d2e443f7a3192217760a (context), social-affairs-various-provisions-act-2018-12-21/p-b79c4f6a784a8010e5e0635b (cited), social-affairs-various-provisions-act-2018-12-21/p-84219ab7ccd25428c0ee74f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b62565af-c28c-4a48-b851-2e046f0a3d83","kind":"definition","title":"Historical (until 31 March 2019): when a construction employer counted, for the withholding rules, as not being a debtor of a subsistence-security fund (royal decree of 27 December 2007 as first published, art. 26, § 2)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"§ 2. Est considéré, pour l’application des mêmes articles, comme § 2. Voor de toepassing van dezelfde artikelen wordt beschouwd\nn’étant pas débiteur auprès d’un Fonds de sécurité d’existence, geen schuldenaar te zijn ten overstaan van een Fonds voor bestaans-\nl’employeur : zekerheid, de werkgever :\n- qui ressortit à la commission paritaire de la construction (CP 124); - die valt onder bevoegdheid van het Paritair Comité voor het\nbouwbedrijf (PC 124);"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"Art. 26. § 1er. Pour l’application de l’article 30bis, § 3, alinéa 7, de la Art. 26. § 1. Voor de toepassing van artikel 30bis, § 3, zevende lid,\nloi du 27 juin 1969 précitée"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"- pour lequel toutes les données relatives aux rémunérations brutes - waarvan alle gegevens betreffende de brutobezoldigingen van de\ndes travailleurs jusque et y compris l’avant dernier trimestre échu sont arbeiders tot en met het voorlaatste vervallen kwartaal ter beschikking\nà disposition de l’Office Patronal d’Organisation et de Contrôle des zijn van de Patronale Dienst voor Organisatie voor Kontrole van de\nrégimes de sécurité d’existence (OPOC) soit du fait même que ces Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter\ndonnées sont à disposition via la Banque-Carrefour de la Sécurité beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze\nsociale après qu’elles aient été transmises par l’employeur à l’O.N.S.S. door de werkgever via de Multifunctionele Aangifte (DmfA) aan de\nvia sa déclaration multifonctionnelle et validées par celui-ci, soit du fait RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat\nque l’employeur, non soumis à la déclaration multifonctionnelle, ait de werkgever die niet aan de DmfA is onderworpen de vereiste\ntransmis à l’OPOC les déclarations exigées; aangiftes aan de PDOK heeft bezorgd;"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1c4f02a717c577e3790389c5","quote":"- qui n’est pas redevable de plus de 70,00 EUR de cotisations dues - die niet meer dan 70,00 EUR verschuldigd is als verschuldigde\ndans le régime des timbres fidélité et intempéries. bijdrage voor de financiering van de getrouwheids- en weerverlet-\nzegels."},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e6","sourceId":"social-affairs-various-provisions-act-2018-12-21","passageId":"p-b5514dc807f32bfd18592e47","quote":"In artikel 26 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, worden de paragrafen 1, 2 en 2/1 opgeheven."},{"id":"e7","sourceId":"social-affairs-various-provisions-act-2018-12-21","passageId":"p-19e6e3e29e0d8d0725a9f941","quote":"Dit hoofdstuk treedt in werking op de eerste dag van het kwartaal dat volgt op het kwartaal waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e8","sourceId":"social-affairs-various-provisions-act-2018-12-21","passageId":"p-b79c4f6a784a8010e5e0635b","quote":"Publicatie: 17 januari 2019"}],"actor":{"text":"An employer that falls under the joint committee for the construction industry (PC 124).","evidenceIds":["e1"]},"action":{"text":"Was considered not to be a debtor of a subsistence-security fund, only for the application of the same articles as § 1, that is art. 30bis, § 3, seventh paragraph, of the Act of 27 June 1969, if the condition on pay data and the condition on the amount were both met.","evidenceIds":["e1","e2"]},"conditions":[{"text":"All data on the gross pay of the workers up to and including the penultimate elapsed quarter were at the disposal of the employers' body OPOC/PDOK, in one of two ways: through the Crossroads Bank for Social Security, after the employer had sent them to the National Social Security Office in the multifunctional declaration (DmfA) and the Office had validated them; or because an employer not subject to the DmfA had sent the required declarations to OPOC/PDOK.","evidenceIds":["e3"]},{"text":"The employer owed no more than EUR 70.00 in contributions for the loyalty and bad-weather stamps. A debt of exactly EUR 70.00 was allowed.","evidenceIds":["e4"]}],"timing":[{"text":"Historical: art. 26 applied from 1 January 2008 (art. 43) until 31 March 2019. Art. 47 of the Act of 21 December 2018 repealed §§ 1, 2 and 2/1. Under art. 48 this took effect on the first day of the quarter after the quarter of publication; the Act was published on 17 January 2019, so on 1 April 2019.","evidenceIds":["e5","e6","e7","e8"]}],"quantities":[{"text":"EUR 70.00 as the maximum debt.","evidenceIds":["e4"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to art. 26, § 2, between 2008 and 2019 were not found in a dated version and stay UNKNOWN.","Not a general clearance of debts to the fund: it served only the debtor test of art. 30bis of the Act of 27 June 1969.","For present questions use art. 30bis, §§ 3 and 3/1, of the Act of 27 June 1969 (lk-78ea0afe-fcec-4587-8031-63462a9dc683).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 26, § 2, of the royal decree of 27 December 2007 was repealed from 1 April 2019 by the Act of 21 December 2018 (arts. 47 and 48). The criteria now stand, in other wording, in art. 30bis, § 3/1, of the Act of 27 June 1969."}}
```

## lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db

- inputSha256: `dc6a6572b9729a8d432a50ae48327deada120821c0170a98368e9010ee4391b4`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-92e4333acd28048dc16af88c (context), royal-decree-2007-12-27-gazette/p-8ab81a58ecbbef32588927c8 (cited), royal-decree-2007-12-27-gazette/p-1c4f02a717c577e3790389c5 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), social-affairs-various-provisions-act-2018-12-21/p-ea5f2c2593665d0818c15675 (context), social-affairs-various-provisions-act-2018-12-21/p-b5514dc807f32bfd18592e47 (cited), social-affairs-various-provisions-act-2018-12-21/p-19e6e3e29e0d8d0725a9f941 (cited), social-affairs-various-provisions-act-2018-12-21/p-22e0ec8992290ba1bcadcb59 (context), social-affairs-various-provisions-act-2018-12-21/p-d633d2e443f7a3192217760a (context), social-affairs-various-provisions-act-2018-12-21/p-b79c4f6a784a8010e5e0635b (cited), social-affairs-various-provisions-act-2018-12-21/p-84219ab7ccd25428c0ee74f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db","kind":"definition","title":"Historical (until 31 March 2019): when an employer counted, for the withholding rules, as not being a debtor of the National Social Security Office (royal decree of 27 December 2007 as first published, art. 26, § 1)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"Art. 26. § 1er. Pour l’application de l’article 30bis, § 3, alinéa 7, de la Art. 26. § 1. Voor de toepassing van artikel 30bis, § 3, zevende lid,\nloi du 27 juin 1969 précitée, est considéré comme n’étant pas débiteur van de voornoemde wet van 27 juni 1969, wordt beschouwd geen\nauprès de l’Office national de Sécurité social, l’employeur qui : schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale\nZekerheid, de werkgever die :"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"- a transmis à l’Office précité toutes les déclarations requises jusque et - aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezon-\ny compris celles relatives à l’avant-dernier trimestre écoulé; den tot en met de aangiften betreffende het voorlaatste verlopen\nkwartaal;"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"- n’est pas redevable de plus de 2.500,00 EUR en cotisations, - niet meer dan 2.500,00 EUR verschuldigd is als bijdragen, vermeer-\nmajorations, indemnités forfaitaires, intérêts de retard ou frais judiciai- deringen, vaste vergoedingen, nalatigheidsinteresten of gerechtskosten;\nres;"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"- par dérogation au tiret qui précède, pour l’employeur ressortissant - in afwijking van het streepje dat voorafgaat, voor de werkgever die\nà la Commission paritaire de la construction qui n’était pas redevable ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen\nde cotisations au trimestre correspondant de l’année civile précédente, bijdragen verschuldigd was voor het overeenstemmend kwartaal van\navoir payé les provisions visées à l’article 34bis de l’arrêté royal du het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in\n28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant artikel 34bis van het koninklijk besluit van 28 november 1969 in\nl’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet\ntravailleurs. van 28 december 1944 betreffende de sociale zekerheid der werkne-\nmers."},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e6","sourceId":"social-affairs-various-provisions-act-2018-12-21","passageId":"p-b5514dc807f32bfd18592e47","quote":"In artikel 26 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, worden de paragrafen 1, 2 en 2/1 opgeheven."},{"id":"e7","sourceId":"social-affairs-various-provisions-act-2018-12-21","passageId":"p-19e6e3e29e0d8d0725a9f941","quote":"Dit hoofdstuk treedt in werking op de eerste dag van het kwartaal dat volgt op het kwartaal waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e8","sourceId":"social-affairs-various-provisions-act-2018-12-21","passageId":"p-b79c4f6a784a8010e5e0635b","quote":"Publicatie: 17 januari 2019"}],"actor":{"text":"An employer whose status as debtor had to be determined for art. 30bis, § 3, seventh paragraph, of the Act of 27 June 1969.","evidenceIds":["e1"]},"action":{"text":"Was considered not to be a debtor of the National Social Security Office if it met both the condition on declarations and the condition on the amount.","evidenceIds":["e1"]},"conditions":[{"text":"It had sent the Office all required declarations up to and including those for the penultimate elapsed quarter.","evidenceIds":["e2"]},{"text":"It owed no more than EUR 2,500.00 in contributions, surcharges, fixed fees, late interest or legal costs.","evidenceIds":["e3"]}],"exceptions":[{"text":"Only for an employer under the joint committee for the construction industry that owed no contributions in the corresponding quarter of the previous calendar year: instead of the condition on the amount, it had to have paid the provisions of art. 34bis of the royal decree of 28 November 1969. The condition on declarations remained.","evidenceIds":["e4"]}],"timing":[{"text":"Historical: art. 26 applied from 1 January 2008 (art. 43) until 31 March 2019. Art. 47 of the Act of 21 December 2018 repealed §§ 1, 2 and 2/1. Under art. 48 this took effect on the first day of the quarter after the quarter of publication; the Act was published on 17 January 2019, so on 1 April 2019.","evidenceIds":["e5","e6","e7","e8"]}],"quantities":[{"text":"EUR 2,500.00 as the maximum debt; a debt of exactly that amount was allowed.","evidenceIds":["e3"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to art. 26, § 1, between 2008 and 2019 were not found in a dated version and stay UNKNOWN.","The wording of art. 34bis of the royal decree of 28 November 1969 in 2008 stays UNKNOWN: the archived text is that of the royal decree of 22 January 2010, in force from 1 January 2010, with later changes.","For present questions use art. 30bis, §§ 3 and 3/1, of the Act of 27 June 1969 (lk-498e3469-f72f-4cb8-9afc-41b1f1b6a437). The derogation there names every PC 124 employer and does not repeat the condition on the quarter of the previous year, so that condition must not be carried over.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 26, § 1, of the royal decree of 27 December 2007 was repealed from 1 April 2019 by the Act of 21 December 2018 (arts. 47 and 48). The criteria now stand, in other wording, in art. 30bis, § 3/1, of the Act of 27 June 1969."}}
```

## lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f

- inputSha256: `cb92da0d83ce09fed4f5523e2ebacd367cd587ca160254fc8e311d53bb6824bf`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-ac61e8c9cd0d57003c5f7a6f (context), dimona-royal-decree-2002-recopy-2026-12/p-57812c220f75e7d72eb72edd (cited), dimona-royal-decree-2002-recopy-2026-12/p-9dd12d31cd14815684a030bc (context), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (context), dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (cited), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (cited), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (context), dimona-royal-decree-2002-recopy-2026-12/p-2ab64161192e2c7cd12e682d (cited), dimona-royal-decree-2002-recopy-2026-12/p-65ade6229837ffa353b2111d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f","kind":"deadline","title":"Dimona with a declared end time: if the worker works longer than declared, adapt the working-time data within eight hours after the declared end time, or by 08:00 the next day if that end time lies between 20:00 and 24:00 (royal decree of 5 November 2002, art. 9quinquies)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-57812c220f75e7d72eb72edd","quote":"Wanneer een [2 werknemer]2 wordt tewerkgesteld voor een langere dagelijkse periode dan deze aangekondigd in de onmiddellijke aangifte van tewerkstelling die in het begin van de dag wordt gedaan, moet de werkgever de gegevens aanpassen betreffende de arbeidstijd, zoals deze worden beoogd bij [2 artikel 5bis, § 2, 2°, en § 3, eerste lid, 1°, artikel 6, 6°, 2° en artikel 7/1, tweede lid]2, uiterlijk binnen de periode van acht uur die op het in, de initiële aangifte voorziene einduur volgt."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"§ 2. De werkgever die ressorteert onder het Paritair Comité [3 voor het tuinbouwbedrijf, het paritair comité voor de landbouw, het paritair comité voor de begrafenisondernemingen]3 of onder het paritair comité voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :\n1° het tijdstip van het begin van de prestatie;\n2° het tijdstip van het einde van de prestatie."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :\n1° het tijdstip van het begin van de prestaties;\n2° het tijdstip van het einde van de prestaties.)"},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-2ab64161192e2c7cd12e682d","quote":"Gaat het om een arbeidsovereenkomst van bepaalde duur die mondeling wordt gesloten, dan worden de gegevens opgesomd in artikel 4 meegedeeld per dag, aangevuld met de hoedanigheid van flexi-jobwerknemer en het tijdstip van het begin en einde van de prestatie."},{"id":"e6","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-57812c220f75e7d72eb72edd","quote":"Wanneer het initieel aangekondigde einduur tussen 20 en 24 uur valt, heeft de werkgever de tijd tot acht uur van de volgende kalenderdag."},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-57812c220f75e7d72eb72edd","quote":"<ingevoegd bij KB 2006-07-01/62, art. 1; Inwerkingtreding : 01-07-2006>"},{"id":"e8","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-57812c220f75e7d72eb72edd","quote":"(2)<W 2016-12-01/13, art. 2,4°, 016; Inwerkingtreding : 16-12-2016>"}],"actor":{"text":"An employer who declared, in the immediate declaration at the start of the day, working-time data as meant in art. 5bis, § 2, 2° or § 3, first paragraph, 1°, in art. 6, 6°, 2° or in art. 7/1, second paragraph.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"If the worker is employed for a longer daily period than declared, must adapt the working-time data.","evidenceIds":["e1"]},"conditions":[{"text":"The data concerned are: the end time for occasional workers under art. 5bis, § 2 (horticulture, agriculture, funeral undertakings, agency work); the start and end time under art. 5bis, § 3 (hotel sector, or an agency with a hotel-sector user), so not the day block; the end time for agency workers employed as occasional workers with a user in the hotel sector, agriculture or horticulture (art. 6, 6°, 2°); and the start and end time per day for flexi-job workers with an oral contract for a fixed term (art. 7/1, second paragraph).","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"At the latest within eight hours after the end time in the initial declaration. If that end time lies between 20:00 and 24:00, the employer has until 08:00 on the following calendar day.","evidenceIds":["e1","e6"]},{"text":"Art. 9quinquies applies from 1 July 2006. Its present list of articles applies from 16 December 2016.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Eight hours; 08:00 on the following calendar day for a declared end time between 20:00 and 24:00.","evidenceIds":["e1","e6"]}],"limitations":["Read from the Justel consolidated text of the royal decree of 5 November 2002 in the archive copy of December 2026. The instructions and the technical specifications of the National Social Security Office for Dimona were not read.","The article does not cover a declaration without such daily times, such as an ordinary Dimona for an indefinite period. A PC 124 employer is concerned only if it uses one of the listed declarations, for example for an oral fixed-term flexi-job contract. Whether flexi-jobs are allowed for certain construction work is not stated here.","A shorter working day than declared falls under another article. Never report a Dimona as accepted without the positive confirmation of the institution.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c

- inputSha256: `9c6821ece70922e1f086badc1b5eb902226b8382085d427f60539ff2d0b6bb06`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-3c85a0304bc33e64fc0911be (context), royal-decree-2007-12-27-gazette/p-5389eafb9fed0852c2824c93 (cited), royal-decree-2007-12-27-gazette/p-78f66be892dbd91170cfacaf (context), royal-decree-2007-12-27/p-94e2e806a167a104d669eeb5 (context), royal-decree-2007-12-27/p-e7c80fe78423304a83701d7e (cited), royal-decree-2007-12-27/p-b10b1b65eda8deb8a7c67144 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c","kind":"definition","title":"Historical (1 January 2008 to 31 May 2009): the declaration of works under art. 30bis, § 7, of the Act of 27 June 1969 covered only the activities within the scope of the joint committee for construction (royal decree of 27 December 2007, art. 38)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-5389eafb9fed0852c2824c93","quote":"Art. 38. Par dérogation à l’article 1er, pour la période du 1er jan- Art. 38. In afwijking van artikel 1, zijn, voor de periode van\nvier 2008 au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la 1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in\nloi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant artikel 30bis, § 7 van de wet van 27 juni 1969 tot herziening van de\nla sécurité sociale des travailleurs, sont les activités relevant du champ besluitwet van 28 december 1944 betreffende de maatschappelijke\nd’application de la Commission paritaire de la construction. zekerheid der arbeiders, de werkzaamheden die onder de werkings-\nsfeer van het Paritair Comité voor het bouwbedrijf vallen."},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-e7c80fe78423304a83701d7e","quote":"voor de periode van 1 januari 2008 tot 31 mei 2009"}],"actor":{"text":"The provision addressed no person; it fixed which activities fell under art. 30bis, § 7, of the Act of 27 June 1969.","evidenceIds":["e1"]},"action":{"text":"Defined those activities, by derogation from art. 1 of the decree, as the activities within the scope of the joint committee for the construction industry. The test was the activity, not the joint committee of the contractor.","evidenceIds":["e1"]},"timing":[{"text":"Only for the period from 1 January 2008 to 31 May 2009. The consolidated text still shows the article, but its period has ended.","evidenceIds":["e1","e2"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","The scope of the joint committee for construction and the wording of art. 30bis, § 7, in 2008 and 2009 were not read in a dated version and stay UNKNOWN.","No present limit of the declaration of works to construction activities under PC 124 follows from this record.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 38 applied only from 1 January 2008 to 31 May 2009. The works to be declared now follow from art. 30bis, §§ 1 and 7, of the Act of 27 June 1969 and arts. 30 and 31 of the decree."}}
```

## lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a

- inputSha256: `300a7b262864d1ee5b7ee52c7e1824628cc2075e7667c10ee14cc5b0dd7c9b38`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-5389eafb9fed0852c2824c93 (cited), royal-decree-2007-12-27-gazette/p-78f66be892dbd91170cfacaf (cited), royal-decree-2007-12-27-gazette/p-9674497521a564b369e80853 (context), royal-decree-2007-12-27-gazette/p-3c85a0304bc33e64fc0911be (context), royal-decree-2007-12-27/p-e7c80fe78423304a83701d7e (context), royal-decree-2007-12-27/p-b10b1b65eda8deb8a7c67144 (cited), royal-decree-2007-12-27/p-4c7bf5b17adb506b2b6945a7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a","kind":"deadline","title":"Historical (before 1 August 2009): one-off supply of information on works under written contracts dated before 1 June 2009 that did not have to be declared before (royal decree of 27 December 2007, art. 39)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-78f66be892dbd91170cfacaf","quote":"Art. 39. L’entrepreneur à qui le commettant a fait appel, qui effectue Art. 39. De aannemer op wie de opdrachtgever een beroep heeft\ndes travaux sur base de conventions conclues par écrit et datées avant gedaan en die op basis van schriftelijk afgesloten overeenkomsten\nle 1er juin 2009 et qui ne devaient pas être communiquées en application gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van\nde l’article 38, doit fournir les renseignements visés aux articles 30 et 31 artikel 38 niet moesten worden meegedeeld, moet de in artikelen 30 en\navant le 1er août 2009 pour autant que ces travaux ne soient pas 31 bedoelde inlichtingen verstrekken voor 1 augustus 2009, voor zover\nterminés avant le 1er octobre 2009. deze werken niet zullen zijn beëindigd voor 1 oktober 2009."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-5389eafb9fed0852c2824c93","quote":"Art. 38. Par dérogation à l’article 1er, pour la période du 1er jan- Art. 38. In afwijking van artikel 1, zijn, voor de periode van\nvier 2008 au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la 1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in\nloi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant artikel 30bis, § 7 van de wet van 27 juni 1969 tot herziening van de\nla sécurité sociale des travailleurs, sont les activités relevant du champ besluitwet van 28 december 1944 betreffende de maatschappelijke\nd’application de la Commission paritaire de la construction. zekerheid der arbeiders, de werkzaamheden die onder de werkings-\nsfeer van het Paritair Comité voor het bouwbedrijf vallen."},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-b10b1b65eda8deb8a7c67144","quote":"moet de in artikelen 30 en 31 bedoelde inlichtingen verstrekken voor 1 augustus\n2009, voor zover deze werken niet zullen zijn beëindigd voor 1 oktober 2009."}],"actor":{"text":"A contractor whom the principal had engaged and who carried out works on the basis of written contracts dated before 1 June 2009.","evidenceIds":["e1"]},"action":{"text":"Had to supply the information meant in arts. 30 and 31 of the decree.","evidenceIds":["e1"]},"conditions":[{"text":"Under art. 38 the works did not have to be declared: until 31 May 2009 only activities within the scope of the joint committee for construction had to be.","evidenceIds":["e1","e2"]},{"text":"The works would not be finished before 1 October 2009.","evidenceIds":["e1"]}],"timing":[{"text":"Before 1 August 2009. The consolidated text still shows the article, but its deadline has passed.","evidenceIds":["e1","e3"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","The wording of arts. 30 and 31 of the decree and of art. 30bis, § 7, of the Act in 2009 was not compared with a dated version and stays UNKNOWN.","No present duty follows from this record.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"The one-off deadline of art. 39 passed on 1 August 2009. Declarations of works now follow from art. 30bis, § 7, of the Act of 27 June 1969 and arts. 30 and 31 of the decree."}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### collective-agreements-act-1968 p-e1cd8d157d07028de53eb471 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 46. De Koning bepaalt de toekenningsvoorwaarden en het bedrag van de vergoedingen die worden toegekend aan de voorzitters, ondervoorzitters, leden en secretarissen van de paritaire comités en subcomités.
AFDELING III. _ WERKING.
```

### collective-agreements-act-1968 p-530ea54b11f6643ccc3e97ba (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 47.[1 § 1. De paritaire comités en subcomités beraadslagen en beslissen alleen dan geldig, wanneer ten minste de helft van de gewone of plaatsvervangende leden die de werkgevers vertegenwoordigen, en de helft van de gewone of plaatsvervangende leden die de werknemers vertegenwoordigen, aanwezig zijn.
Mits akkoord van alle organisaties bij de aanvang van de vergadering en op basis van een beslissing van de voorzitter kunnen de leden van de paritaire comités en subcomités ook geldig beraadslagen en beslissen, wanneer minstens één gewoon of plaatsvervangend lid van elke organisatie die de werkgevers vertegenwoordigt en één gewoon of plaatsvervangend lid van elke organisatie die de werknemers vertegenwoordigt, aanwezig is, ongeacht het aantal aanwezige gewone of plaatsvervangende leden.
§ 2. Alleen de bij artikel 39, 2, bedoelde leden hebben een beslissende stem.
De beslissingen worden genomen bij eenparigheid van stemmen van de aanwezige leden, tenzij een bijzondere wet het anders bepaald.]1
----------
(1)<KB 37 2020-06-24/10, art. 3, 030; Inwerkingtreding : 03-07-2020>
```

### collective-agreements-act-1968 p-efcec0a5b4db6b97220a8525 (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 48. De plaatsvervangende leden kunnen alleen zitting hebben ter vervanging van de gewone leden, die verhinderd zijn.
```

### collective-agreements-act-1968 p-38cb683633aaf950490c6a30 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 38. De paritaire comités en subcomités hebben als opdracht :
1. collectieve arbeidsovereenkomsten door de vertegenwoordigde organisaties tot stand te doen komen;
2. geschillen tussen werkgevers en werknemers te voorkomen of bij te leggen;
3. de Regering, de Nationale Arbeidsraad, de Centrale Raad voor het bedrijfsleven of de bedrijfsraden, op hun verzoek of op eigen initiatief, te adviseren over aangelegenheden die tot hun bevoegdheid behoren;
4. elke andere taak te vervullen die hun door of krachtens de wet is toevertrouwd.
Wanneer door of krachtens een wet een bepaalde taak aan de paritaire comités is opgedragen, wordt deze door de Nationale Arbeidsraad vervuld, wanneer geen paritair comité is opgericht of het opgerichte paritair comité niet werkt.
AFDELING II. _ SAMENSTELLING.
```

### collective-agreements-act-1968 p-cdcdc9510a9f15292356821d (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 39. De paritaire comités en subcomités zijn samengesteld uit :
1. een voorzitter en een ondervoorzitter;
2. een gelijk aantal vertegenwoordigers van werkgeversorganisaties en van werknemersorganisaties;
3. twee of meer secretarissen.
```

### collective-agreements-act-1968 p-aba415ca1957992a5d72648b (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 40. De Koning benoemt de voorzitters en ondervoorzitters onder de personen die bevoegd zijn in sociale aangelegenheden en onafhankelijk staan tegenover de belangen waarmee het paritair comité of subcomité te maken heeft.
De functie van voorzitter en ondervoorzitter is onverenigbaar met de uitoefening van een mandaat van lid van een der Wetgevende Kamers.
De ondervoorzitter vervangt de voorzitter bij diens verhindering. Is de ondervoorzitter verhinderd, dan wordt hij vervangen door een ambtenaar die door de Minister is aangewezen.
In de uitoefening van hun opdracht staan de voorzitter en de ondervoorzitter onder het gezag van de Minister.
```

### collective-agreements-act-1968 p-030e086aa4f160e3ef49e505 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 49. De Koning bepaalt de werkwijze van de paritaire comités en subcomités.
De Minister houdt toezicht op de werking van de paritaire comités en subcomités.
```

### covid-special-powers-royal-decree-37-2020-06-24 p-9344947563e4845dbc5b0c89 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 2. Artikel 18 van dezelfde wet wordt vervangen als volgt :
" § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging. "
```

### covid-special-powers-royal-decree-37-2020-06-24 p-3215b855d22a21086d7a89b0 (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 3. Artikel 47 van dezelfde wet wordt vervangen als volgt :
" § 1. De paritaire comités en subcomités beraadslagen en beslissen alleen dan geldig, wanneer ten minste de helft van de gewone of plaatsvervangende leden die de werkgevers vertegenwoordigen, en de helft van de gewone of plaatsvervangende leden die de werknemers vertegenwoordigen, aanwezig zijn.
Mits akkoord van alle organisaties bij de aanvang van de vergadering en op basis van een beslissing van de voorzitter kunnen de leden van de paritaire comités en subcomités ook geldig beraadslagen en beslissen, wanneer minstens één gewoon of plaatsvervangend lid van elke organisatie die de werkgevers vertegenwoordigt en één gewoon of plaatsvervangend lid van elke organisatie die de werknemers vertegenwoordigt, aanwezig is, ongeacht het aantal aanwezige gewone of plaatsvervangende leden.
§ 2. Alleen de bij artikel 39, 2, bedoelde leden hebben een beslissende stem.
De beslissingen worden genomen bij eenparigheid van stemmen van de aanwezige leden, tenzij een bijzondere wet het anders bepaald. "
```

### covid-special-powers-royal-decree-37-2020-06-24 p-d81f25de40af1b367a7bf2e7 (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 4. Dit hoofdstuk heeft uitwerking met ingang van 1 maart 2020, met uitzondering van artikel 3, dat in werking treedt op de dag waarop dit besluit in het Belgisch Staatsblad wordt bekendgemaakt.
HOOFDSTUK 2. - Sociale en fiscale Maribel
```

### covid-special-powers-royal-decree-37-2020-06-24 p-96ea894101cc6f78585cbc09 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 5. Voor de toepassing van dit besluit wordt met Fonds sociale Maribel bedoeld, de fondsen opgericht met toepassing van artikel 35, § 5, C, 1° en 2°, a) van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid.
```

### covid-special-powers-royal-decree-37-2020-06-24 p-d41d5a40ee11e97f4dc21353 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 27 maart 2020 die machtiging verleent aan de Koning om maatregelen te nemen in de strijd tegen de verspreiding van het coronavirus COVID-19 (II), de artikelen 2 en 5, §§ 1 en 2;
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de artikelen 30, § 2, eerste lid, 30ter, § 1/1, eerste lid en 30sexies, § 2, eerste lid;
Gelet op de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid;
Gelet op de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, artikel 4, § 1, genummerd bij de wet van 7 april 1999 en gewijzigd bij de wet van 28 februari 2014;
Gelet op het Sociaal Strafwetboek;
Gelet op titel 4 betreffende de maatregelen in verband met het gezondheidstoezicht op de werknemers van boek I van de codex over het welzijn op het werk, gewijzigd bij de wet van 5 mei 2019 en het koninklijk besluit van 14 mei 2019;
Gelet op het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 26 mei 2020;
Gelet op de akkoordbevinding van de Minister van Begroting, gegeven op 29 mei 2020;
Gelet op het artikel 8 van de wet van 15 december 2013 houdende diverse bepalingen inzake administratieve vereenvoudiging, is dit besluit vrijgesteld van een regelgevingsimpactanalyse;
Gelet op het advies nr. 67.527/1 van de Raad van State, gegeven op 9 juni 2020 en op het advies nr. 67.610/1 van de Raad van State, gegeven op 19 juni 2020, met toepassing van artikel 4, derde lid, van de wet van 27 maart 2020 die machtiging verleent aan de Koning om maatregelen te nemen in de strijd tegen de verspreiding van het coronavirus COVID-19 (I);
Op de voordracht van de Minister van Justitie, de Minister van Veiligheid en Binnenlandse Zaken, de Minister van Sociale Zaken, de Minister van Werk, de Minister van Zelfstandigen en de Minister belast met de Bestrijding van sociale fraude, en op het Advies van Onze in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### covid-special-powers-royal-decree-37-2020-06-24 p-31d55f2f1ae876178c014477 (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Wijziging(en)
Wet van 24-12-2020 gepubliceerd op 15-01-2021
Gewijzigd artikel :BEVESTIGING
```

### covid-special-powers-royal-decree-37-2020-06-24 p-08c7da353ea7e75e12b7b8b9 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het ontwerpbesluit dat wij de eer hebben voor te leggen ter ondertekening aan Uwe Majesteit beoogt :
-de mogelijkheid te openen om collectieve arbeidsovereenkomsten, zowel deze die in een paritair orgaan als deze die op ondernemingsvlak worden gesloten, te kunnen laten ondertekenen via een gekwalificeerde elektronische handtekening zoals hieronder uitgelegd. Deze mogelijkheid geldt ook voor andere akten zoals de opzeggingen van en de toetredingen tot een overeenkomst.
Gelet op het beoogde opzet van dit ontwerpbesluit, met name het creëren van de mogelijkheid om collectieve arbeidsovereenkomsten op een elektronische wijze af te sluiten, impliceert dit eveneens dat de vergaderingen van paritaire organen ook elektronisch zouden kunnen verlopen.
De mogelijkheid van het elektronisch vergaderen van paritaire organen zal mogelijk gemaakt worden via een (aparte) wijziging van het gewoon koninklijk uitvoeringsbesluit van 6 november 1969 tot vaststelling van de algemene regels voor de werking van de paritaire comités en paritaire subcomités.
Deze aanpassingen zijn bedoeld om te voorzien in het gebod van sociale afstand dat de autoriteiten hebben opgelegd sinds de verspreiding van de infecties die verband houden met COVID-19.
Deze maatregelen maken het voorwerp uit van hoofdstuk 1.
- ervoor te zorgen dat de tewerkstelling binnen de non-profitsectoren die gefinancierd wordt via de sociale en fiscale Maribel niet in het gevaar komt door de tijdelijke vermindering aan bijdrages die de COVID-19-epidemie met zich meebrengt.
Deze maatregelen maken het voorwerp uit van hoofdstuk 2.
- nadere modaliteiten vast te leggen wat betreft de schorsing van de uitvoering van de arbeidsovereenkomst wegens tijdelijke overmacht als gevolg van de COVID-19-epidemie.
Als gevolg van de uitbraak van het coronavirus COVID-19 is het voor heel wat werkgevers en werknemers momenteel onmogelijk om de verbintenissen die voortvloeien uit de arbeidsovereenkomst na te leven.
Zo bv. zijn er bedrijven die hun activiteiten dienen te staken omdat zij de regels van social distancing niet kunnen garanderen. Daarnaast worden heel wat bedrijven ook geconfronteerd met een gebrek aan werk als rechtstreeks gevolg van de coronacrisis. Werknemers die tot een risicogroep behoren (bv. personen met een auto-immuunziekte) of die in contact zijn geweest met een besmette persoon, dienen dan weer verplicht in quarantaine te gaan en kunnen zich niet naar het werk begeven, ook als zij voor het overige arbeidsgeschikt zijn.
In de bovenvermelde situaties wordt de uitvoering van de arbeidsovereenkomst geschorst omwille van tijdelijke overmacht, zoals bedoeld in artikel 26 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Door de bijzondere aard van de huidige situatie en het groot aantal werknemers dat momenteel tijdelijk werkloos is (meer dan 1 miljoen personen) evenals het stilzwijgen van de voornoemde wet is het nodig om nadere regels met betrekking tot de toepassing van deze algemene schorsingsgrond te nemen.
De focus dient daarbij te liggen op de bescherming van de werknemers en op het maximale behoud van de tewerkstelling, zodat na het einde van de epidemie zo veel mogelijk werknemers terug hun normale job kunnen opnemen.
Deze nadere modaliteiten maken het voorwerp uit van de hoofdstukken 3 en 4.
- de uitvoering van het periodiek gezondheidstoezicht op de werknemers aan te passen tijdens de periode dat de dringende maatregelen om de verspreiding van het coronavirus te beperken van toepassing zijn opdat de veiligheid en de gezondheid van de medewerkers van de interne en de externe diensten voor preventie en bescherming op het werk die instaan voor de uitvoering van het gezondheidstoezicht en van de werknemers die dit gezondheidstoezicht moeten ondergaan, maximaal gewaarborgd wordt.
Deze aanpassing maakt het voorwerp uit van de hoofdstuk 5.
```

### collective-agreements-act-1968 p-6c6820da51515252faf89b69 (context by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Tekst
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

### collective-agreements-act-1968 p-8462a02d0ef836167a2befdd (cited by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Artikel 1. In deze wet wordt verstaan onder :
1. de overeenkomst : de collectieve arbeidsovereenkomst;
2. de Minister : de Minister tot wiens bevoegdheid de arbeid behoort;
3. paritair orgaan : de Nationale Arbeidsraad, de paritaire comités en de paritaire subcomités;
4. organisatie : de in artikel 3 bedoelde representatieve werknemers- en werkgeversorganisaties.
```

### collective-agreements-act-1968 p-dd2d9e3842ad989d3b7346ad (context by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 2.§ 1. Deze wet is van toepassing op de werknemers en op de werkgevers alsook op de organisaties.
Voor de toepassing van deze wet worden gelijkgesteld met :
1. werknemers : de personen die anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon [3 , behoudens de personen in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]3 [7 ...]7;
2. werkgevers : de personen die de onder 1 bedoelde personen te werk stellen;
3. een arbeidsovereenkomst : de arbeidsverhoudingen tussen de met werknemers en werkgevers gelijkgestelde personen;
4. een bedrijfstak : de groepen van met werkgever gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
5. een onderneming : de inrichtingen van de met werkgevers gelijkgestelde personen;
[4 6. de handtekening : [8 de gekwalificeerde elektronische handtekening]8, in de zin van artikel 3, § 12, van de Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG.]4
§ 2. De nietigheid van de arbeidsovereenkomst kan niet worden ingeroepen ten aanzien van de toepassing van deze wet, wanneer arbeid wordt verricht :
1. ingevolge een arbeidsovereenkomst nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
2. in speelzalen;
[6 3° door een werknemer die zich prostitueert.]6
§ 3. Deze wet is niet van toepassing op :
1. [9 degenen die in dienst zijn van de Staat, de Gemeenschappen, de Gewesten, de Gemeenschapscommissies, de provincies, de gemeenten, de daaronder ressorterende openbare instellingen en de instellingen van openbaar nut met uitzondering van de hieronder opgesomde rechtspersonen:
a) Federale Participatie- en Investeringsmaatschappij, Autoriteit voor Financiële Diensten en Markten, Delcredere en Nationale Bank van België;
b) N.V. Nationale Loterij;
c) Vlaamse Instelling voor Technologisch Onderzoek en de maatschappijen voor sociale huisvesting erkend overeenkomstig de huisvestingscodes van de Gewesten;
d) naamloze vennootschappen van publiek recht "Brussels South Charleroi Airport-Security" en "Liège-Airport-Security";
e) "Société Wallonne des Aéroports", "B.E.FIN", "Société wallonne de Financement complémentaire des Infrastructures", "Société publique d'aide à la qualité de l'environnement", "Société Publique de Gestion de l'Eau", "NewCO", New Samusocial et finance&invest.brussels.]9
De Koning kan evenwel, bij gemotiveerd en in Ministerraad overlegd besluit, de toepassing van deze wet geheel of gedeeltelijk uitbreiden tot die personen of bepaalde categorieën ervan;
```

### collective-agreements-act-1968 p-03e4b22bcc9d54648c854b1d (context by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 23. De individuele arbeidsovereenkomst die door een collectieve arbeidsovereenkomst stilzwijgend werd gewijzigd, blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf.
AFDELING IV. _ IN EEN PARITAIR ORGAAN GESLOTEN OVEREENKOMSTEN.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (cited by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### national-labour-council-act-1952-05-29 p-cc3306a3303c20a4d31cd4b4 (context by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 5. De werkende en plaatsvervangende leden worden voor vier jaar benoemd, (...) <W 27-7-1979, art. 2>
Hun mandaten zijn hernieuwbaar.
```

### national-labour-council-act-1952-05-29 p-7c9606bc6dd370d46853c2f3 (cited by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 5bis.<W 5-12-1968, art.64> Wanneer de Nationale Arbeidsraad bijeenkomt met het oog op het sluiten van een collectieve arbeidsovereenkomst beraadslaagt en beslist hij alleen dan geldig, wanneer ten minste de helft van de gewone of plaatsvervangende leden die de werkgevers vertegenwoordigen, en de helft van de gewone of plaatsvervangende leden die de werknemers vertegenwoordigen, aanwezig zijn.
Alleen de werkgevers- en werknemersvertegenwoordigers hebben een beslissende stem.
[1 In afwijking van artikel 24 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités kunnen de collectieve arbeidsovereenkomsten in de Nationale Arbeidsraad worden gesloten door de organisaties die vertegenwoordigd zijn door minstens 90 % van de leden die de werkgevers vertegenwoordigen en minstens 90 % van de leden die de werknemers vertegenwoordigen.]1
----------
(1)<W 2009-12-30/01, art. 92, 003; Inwerkingtreding : 01-01-2010>
```

### national-labour-council-act-1952-05-29 p-17a04ae46ea15e2ec0c849ad (context by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 6. De Raad maakt zijn huishoudelijk reglement op; het wordt aan de Koning ter goedkeuring voorgelegd. Het kan bepalen dat in de Raad beperkte commissies worden opgericht, bestaande uit een gelijk aantal leden die de werkgevers en leden die de werknemers vertegenwoordigen.
Het reglement bepaalt eveneens de wijze van aanstelling en de werkwijze van een uitvoerend dagelijks bestuur, dat inzonderheid tot opdracht heeft :
1° de agenda van de vergaderingen van de Raad vast te stellen;
2° te zorgen voor het overmaken van de voorstellen, resoluties of adviezen aangenomen door de Raad;
3° de jaarlijkse begrotingsvoorstellen voor te bereiden.
```

### royal-decree-2007-12-27-gazette p-4c9f2d89aa0822ffe7376690 (cited by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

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

### royal-decree-2007-12-27-gazette p-1970196a4b92568123f0d381 (cited by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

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

### royal-decree-2007-12-27-gazette p-b4b412cdf72881d38420fedd (cited by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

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

### royal-decree-2007-12-27-gazette p-ba125c8a346a8813a4c243da (context by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

```text
Art. 4. Le modèle de la demande d’enregistrement est fixé par le Art. 4. Het model van de aanvraag tot registratie wordt vastgesteld
dirigeant de l’administration en charge de l’établissement et du door de leidinggevende ambtenaar van de administratie bevoegd voor
recouvrement des impôts sur les revenus. Elle est signée par le de vestiging en de invordering van de inkomstenbelastingen. De
demandeur ou par son mandataire légal ou statutaire. aanvraag wordt ondertekend door de aanvrager of door zijn wettelijke
of statutaire lasthebber.
```

### royal-decree-2007-12-27-gazette p-1e042a3fb934e2d5665145cc (context by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

```text
§ 4. L’enregistrement comme entrepreneur est accordé aux agences § 4. De registratie als aannemer wordt verleend aan uitzendkantoren
d’intérim agréées pour des activités dans le secteur de la construction die over een erkenning als uitzendkantoor beschikken voor uitzend-
qui remplissent les conditions fixées au § 1er. activiteiten in de bouwsector en voldoen aan de voorwaarden vermeld
in § 1.
```

### royal-decree-2007-12-27-gazette p-36eec66f7039f2e84b3645d6 (context by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

```text
Art. 31. L’article 30bis, § 7, précité, n’est pas applicable aux entre- Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de
preneurs qui ne font pas appel à un sous-traitant, pour les travaux pour aannemers die geen beroep doen op een onderaannemer, voor de
lesquels le montant total, non compris la taxe sur la valeur ajoutée, qui werken waarvoor het totaal bedrag, exclusief de belasting over de
leurs sont concédés est inférieur à 25.000,00 EUR. toegevoegde waarde, die aan hen zijn toevertrouwd, lager is dan
25.000,00 EUR.
CHAPITRE VI. — Mesures transitoires HOOFDSTUK VI. — Overgangsbepalingen
```

### royal-decree-2007-12-27-gazette p-630755c4783a8d3868fec2d9 (cited by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

```text
Art. 32. Par dérogation à l’article 3, § 1er, et § 2, deuxième alinéa, Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de
les entrepreneurs doivent remettre les demandes d’enregistrement aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde
directement à la commission d’enregistrement compétente ou à la registratiecommissie of bij de centrale registratiecommissie indienen tot
commission centrale d’enregistrement jusqu’au dernier jour du trimes- en met de laatste dag van het trimester binnen hetwelk het in die
tre durant lequel la plate-forme centrale automatisée mentionnée dans bepaling vermelde centraal informaticaplatform operationeel is gewor-
cette disposition sera devenue opérationnelle. den.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66289
```

### royal-decree-2007-12-27-gazette p-7c945e4f62eed0315ba621c9 (context by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

```text
Art. 33. Par dérogation à l’article 12, § 1, premier alinéa, le délai de Art. 33. In afwijking van artikel 12, § 1, eerste lid, begint, tot en met
deux mois qui y est mentionné commence à courir à partir de la date de de laatste dag van het trimester binnen hetwelk het in die bepaling
réception de la demande déposée en application de l’article 32, et ce vermelde centraal informaticaplatform operationeel is geworden, de
jusqu’au dernier jour du trimestre dans lequel la plate-forme centrale aldaar vermelde termijn van twee maanden te lopen vanaf de datum
automatisée sera devenue opérationnelle. van ontvangst van de bij toepassing van artikel 32 ingediende
aanvragen.
```

### royal-decree-2007-12-27-gazette p-fc00c2c49022fdb24a8d0bef (context by lk-7abe16ad-12d3-4320-8957-8c57b8fde550, lk-9baf03d0-2562-420c-ad8c-7975094cdec9, lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
Art. 42. L’arrêté royal du 26 décembre 1998 portant exécution des Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering
articles 400, 401, 403, 404 et 406 du Code des impôts sur les revenus van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
1992 et de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi du inkomstenbelastingen 1992 en van artikel 30bis van de wet van
28 décembre 1944 concernant la sécurité sociale des travailleurs, est 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
abrogé. betreffende de maatschappelijke zekerheid der arbeiders, wordt opge-
heven.
CHAPITRE IX. — Entrée en vigueur HOOFDSTUK IX. — Inwerkingtreding
```

### royal-decree-2007-12-27-gazette p-b74ad4a3ac742c2d167ca9b0 (cited by lk-7abe16ad-12d3-4320-8957-8c57b8fde550, lk-9baf03d0-2562-420c-ad8c-7975094cdec9, lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à Art. 43. Dit besluit treedt in werking op 1 januari 2008 met
l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, § 1, laatste lid, die
qui ne sont applicables qu’aux demandes qui sont soumises à partir de slechts van toepassing zijn op de aanvragen die worden ingediend
la date de la création de la commission centrale d’enregistrement visée vanaf de datum van oprichting van de centrale registratiecommissie als
à l’article 9, § 1er, dernier alinéa. bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27-gazette p-7b8825f6ded670931aa1e7e7 (context by lk-7abe16ad-12d3-4320-8957-8c57b8fde550, lk-9baf03d0-2562-420c-ad8c-7975094cdec9, lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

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

### withholding-registration-royal-decree-2012-08-03 p-c04ea9a9b142e80d51723b61 (context by lk-7abe16ad-12d3-4320-8957-8c57b8fde550, lk-9baf03d0-2562-420c-ad8c-7975094cdec9)

```text
Tekst
```

### withholding-registration-royal-decree-2012-08-03 p-b1d1808fd998b4f680cf0380 (cited by lk-7abe16ad-12d3-4320-8957-8c57b8fde550, lk-9baf03d0-2562-420c-ad8c-7975094cdec9)

```text
Artikel 1. De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven.
```

### withholding-registration-royal-decree-2012-08-03 p-c367fdfbff202daaca6c5b6c (cited by lk-7abe16ad-12d3-4320-8957-8c57b8fde550, lk-9baf03d0-2562-420c-ad8c-7975094cdec9)

```text
Art. 2. Treden in werking op 1 september 2012 :
1° de artikelen 17, b), 18, 19 en 20 van de wet van 7 november 2011 houdende fiscale en diverse bepalingen;
2° dit besluit.
```

### withholding-registration-royal-decree-2012-08-03 p-b6889dbf5302aa332e107e09 (context by lk-7abe16ad-12d3-4320-8957-8c57b8fde550, lk-9baf03d0-2562-420c-ad8c-7975094cdec9)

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

### royal-decree-2007-12-27 p-41af165001d1e59c1a43cf1a (context by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

```text
Afdeling 2.
<Opgeheven bij KB 2013-10-22/01, art. 1, 006; Inwerkingtreding : 01-11-2013>
```

### royal-decree-2007-12-27 p-5e7b6fdc69fb80c7804dd495 (cited by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

```text
Art. 3.[1 Voor de vleessector wordt de aannemer gelijkgesteld met de opdrachtgever.]1
----------
Pagina 3 van 9 Copyright Belgisch S taatsblad 18-02-2026
(1)<Hersteld bij KB 2015-12-16/09, art. 2, 008; Inwerkingtreding : 22-12-2015>
```

### royal-decree-2007-12-27 p-209820b78b043e864cdc7609 (context by lk-7abe16ad-12d3-4320-8957-8c57b8fde550)

```text
Art. 4.
<Opgeheven bij KB 2012-08-03/08, art. 1, 004; Inwerkingtreding : 01-09-2012>
```

### royal-decree-2007-12-27-gazette p-bfdb6a02625dc0f8e2a21399 (context by lk-9baf03d0-2562-420c-ad8c-7975094cdec9)

```text
neurs à effectuer des retenues sur factures à défaut de quoi leur gevers en aannemers verplicht zijn inhoudingen op facturen te doen,
responsabilité solidaire peut être mise en cause. Les textes en question zonder dewelke ze hoofdelijk aansprakelijk kunnen worden gesteld.
ne seront applicables que lorsque le SPF Finances sera dans la capacité Bedoelde teksten zullen slechts van toepassing zijn wanneer de FOD
de faire la publicité des dettes de ses débiteurs dans le respect de la loi Financiën de schulden van zijn schuldenaars zal kunnen bekendmaken
du 8 décembre 1992 relative à la protection de la vie privée à l’égard des mits naleving van de wet van 8 december 1992 tot bescherming van de
traitements de données à caractère personnel. Cette suspension n’entrant persoonlijke levenssfeer ten opzichte van de verwerking van persoons-
pas dans les mesures transitoires que le Roi peut prendre en application gegevens. Deze opschorting maakt geen deel uit van de overgangs-
de l’article 146 de la loi-programme du 27 avril 2007; maatregelen die de Koning bij toepassing van artikel 146 van de
programmawet van 27 april 2007 kan nemen;
Sur la proposition de Notre Vice-Premier Ministre et Ministre des Op de voordracht van Onze Vice-Eerste Minister en Minister van
Finances, de Notre Ministre de l’Economie et des Indépendants, de Financiën, Onze Minister van Economie en Zelfstandigen, Onze
Notre Ministre des Affaires sociales et de Notre Ministre de l’Emploi, Minister van Sociale Zaken en Onze Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
CHAPITRE I . — Champ d’application HOOFDSTUK I. — Werkingssfeer
er
```

### royal-decree-2007-12-27-gazette p-cf73224791fa23401e836c4a (cited by lk-9baf03d0-2562-420c-ad8c-7975094cdec9)

```text
Article 1 . Les activités visées à l’article 400, 1°, du Code des impôts Artikel 1. De in artikel 400, 1°, van het Wetboek van de inkomsten-
sur les revenus 1992 et à l’article 30bis, § 1er, 1°, de la loi du 27 juin 1969 belastingen 1992 en in artikel 30bis, § 1, 1°, van de wet van 27 juni 1969
révisant l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale tot herziening van de besluitwet van 28 december 1944 betreffende de
des travailleurs, sont les activités visées à l’article 20, § 2, de l’arrêté maatschappelijke zekerheid der arbeiders, bedoelde werkzaamheden
royal n° 1 du 29 décembre 1992, relatif aux mesures tendant à assurer zijn de werkzaamheden die zijn vermeld in artikel 20, § 2, van het
le paiement de la taxe sur la valeur ajoutée. koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de
regeling voor de voldoening van de belasting over de toegevoegde
waarde.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66277
CHAPITRE II. — Enregistrement comme entrepreneur HOOFDSTUK II. — Registratie als aannemer
re
Section 1 . — Conditions à remplir pour pouvoir être enregistré Afdeling 1. — Voorwaarden waaraan moet worden voldaan
comme entrepreneur om als aannemer te kunnen worden geregistreerd
```

### royal-decree-2007-12-27-gazette p-1d90a79dc6ea6073883c4dc6 (context by lk-9baf03d0-2562-420c-ad8c-7975094cdec9)

```text
Art. 2. § 1er. L’enregistrement comme entrepreneur n’est accordé Art. 2. § 1. De registratie als aannemer wordt slechts verleend aan
qu’aux entrepreneurs qui, au moment de la décision de la commission aannemers die op het ogenblik van de beslissing van de in afdeling 5
d’enregistrement visée à la section 5, remplissent les conditions hierna bedoelde registratiecommissie voldoen aan de navolgende
suivantes : voorwaarden :
1° s’il s’agit d’une personne physique, être établie en Belgique, dans 1° indien het een natuurlijke persoon betreft, gevestigd zijn in België,
un autre Etat membre de l’Espace économique européen ou dans un in een andere lidstaat van de Europese Economische Ruimte of in een
Etat dont les entreprises doivent, conformément à un accord interna- staat waarvan de ondernemingen ingevolge een internationaal akkoord
tional, être traitées en Belgique de la même façon que les entreprises in België op dezelfde manier moeten worden behandeld als de
belges; s’il s’agit d’une personne morale, avoir été constituée en Belgische ondernemingen; indien het een rechtspersoon betreft, opge-
conformité avec la législation belge, avec celle d’un autre Etat membre richt zijn in overeenstemming met de Belgische wetgeving, met die van
de l’Espace économique européen ou d’un Etat dont les entreprises een andere lidstaat van de Europese Economische Ruimte of met die
doivent, conformément à un accord international, être traitées en van een staat waarvan de ondernemingen ingevolge een internationaal
Belgique de la même façon que les entreprises belges et avoir son siège akkoord in België op dezelfde manier moeten worden behandeld als de
social, son principal établissement ou son siège de direction ou Belgische ondernemingen, en zijn maatschappelijke zetel, zijn voor-
d’administration dans l’Espace économique européen ou dans cet Etat; naamste inrichting of zijn zetel van bestuur of beheer binnen die
Europese Economische Ruimte of in die staat hebben;
2° pour une activité visée à l’article 1er, être inscrit, soit dans la 2° voor een in artikel 1 bedoelde werkzaamheid, ofwel ingeschreven
Banque-carrefour des Entreprises en qualité d’entreprise commerciale zijn in de Kruispuntbank van Ondernemingen in de hoedanigheid van
ou artisanale, soit au registre du commerce ou au registre professionnel een handels- of ambachtonderneming, ofwel in het handelsregister of
conformément aux exigences de la législation de l’Etat membre de in het beroepsregister volgens de eisen van de wetgeving van de
```

### royal-decree-2007-12-27-gazette p-3c85a0304bc33e64fc0911be (context by lk-9baf03d0-2562-420c-ad8c-7975094cdec9, lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c, lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a)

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

### royal-decree-2007-12-27-gazette p-5389eafb9fed0852c2824c93 (cited by lk-9baf03d0-2562-420c-ad8c-7975094cdec9, lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c, lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a)

```text
Art. 38. Par dérogation à l’article 1er, pour la période du 1er jan- Art. 38. In afwijking van artikel 1, zijn, voor de periode van
vier 2008 au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la 1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in
loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant artikel 30bis, § 7 van de wet van 27 juni 1969 tot herziening van de
la sécurité sociale des travailleurs, sont les activités relevant du champ besluitwet van 28 december 1944 betreffende de maatschappelijke
d’application de la Commission paritaire de la construction. zekerheid der arbeiders, de werkzaamheden die onder de werkings-
sfeer van het Paritair Comité voor het bouwbedrijf vallen.
```

### royal-decree-2007-12-27-gazette p-78f66be892dbd91170cfacaf (cited by lk-9baf03d0-2562-420c-ad8c-7975094cdec9, lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c, lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a)

```text
Art. 39. L’entrepreneur à qui le commettant a fait appel, qui effectue Art. 39. De aannemer op wie de opdrachtgever een beroep heeft
des travaux sur base de conventions conclues par écrit et datées avant gedaan en die op basis van schriftelijk afgesloten overeenkomsten
le 1er juin 2009 et qui ne devaient pas être communiquées en application gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van
de l’article 38, doit fournir les renseignements visés aux articles 30 et 31 artikel 38 niet moesten worden meegedeeld, moet de in artikelen 30 en
avant le 1er août 2009 pour autant que ces travaux ne soient pas 31 bedoelde inlichtingen verstrekken voor 1 augustus 2009, voor zover
terminés avant le 1er octobre 2009. deze werken niet zullen zijn beëindigd voor 1 oktober 2009.
CHAPITRE VII. — Dispositions modificatives HOOFDSTUK VII. — Wijzigingsbepalingen
```

### royal-decree-2007-12-27 p-5eb7ac79d1652da70fb81b89 (context by lk-9baf03d0-2562-420c-ad8c-7975094cdec9)

```text
Art. 43-44
Tekst
HOOFDSTUK I. [1 - Werkingssfeer van artikel 53, eerste lid, 1°, b, van het Wetboek van de minnelijke en
gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en artikel 30ter van de wet van 27 juni 1969
tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der
Pagina 2 van 9 Copyright Belgisch S taatsblad 18-02-2026
arbeiders]1
----------
(1)<KB 2019-12-20/02, art. 15, 010; Inwerkingtreding : 01-01-2020>
```

### royal-decree-2007-12-27 p-e66fe06fdaeab2b70c6c0a6d (cited by lk-9baf03d0-2562-420c-ad8c-7975094cdec9)

```text
Artikel 1.[1 Voor de sector van de bewakings- en/of toezichtsdiensten zijn de [2 in artikel 53, eerste lid, 1°, b,
van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]2 en
```

### royal-decree-2007-12-27 p-589fa99b71948c71da8ea551 (cited by lk-9baf03d0-2562-420c-ad8c-7975094cdec9)

```text
artikel 30ter, § 1, 1°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders, bedoelde werken of diensten de activiteiten en
diensten beschreven in het koninklijk besluit van 7 november 1983 tot oprichting en tot vaststelling van de
benaming en van de bevoegdheid van het Paritair Comité voor de bewakings- en/of toezichtsdiensten en tot
vaststelling van het aantal leden ervan.]1
----------
(1)<KB 2013-07-17/22, art. 3, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2019-12-20/02, art. 16, 010; Inwerkingtreding : 01-01-2020>
HOOFDSTUK II.
<Opgeheven bij KB 2013-10-22/01, art. 1, 006; Inwerkingtreding : 01-11-2013>
Afdeling 1.
<Opgeheven bij KB 2013-10-22/01, art. 1, 006; Inwerkingtreding : 01-11-2013>
```

### royal-decree-2007-12-27 p-01d0268de2b5560e05ca3ee9 (context by lk-9baf03d0-2562-420c-ad8c-7975094cdec9)

```text
Art. 2.[1 Voor de vleessector zijnde [3 in artikel 53, eerste lid, 1°, b, van het Wetboek van de minnelijke en
gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]3 en artikel 30ter, § 1, 1°, van de wet van
27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid
der arbeiders, bedoelde werken of diensten :
1° Wat de uitsnijderijen betreft :
a) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
b) Primaire opslag;
c) Productie;
d) Finale opslag;
e) Verpakken en etiketteren van het eindproduct;
f) Opslag (gekoeld)en distributie (logistiek).
2° Wat de vleesbereidingen en vleesproducten betreft :
a) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
b) Primaire opslag;
c) Grondstofvoorbereiding;
d) Productie van (verse) vleesbereidingen;
e) Productie van vleesproducten;
f) Finale opslag;
g) Verpakken en etiketteren van het eindproduct;
h) Opslag(gekoeld) en distributie(logistiek).
```

### constructiv-statutes-cao-2016 p-4fe161cb23f125011cd3ef8b (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Artikel 10. De in artikelen 7 § 1, 8 en 9 beoogde Article 10. Les organismes visés aux articles 7 § 1,
instellingen zijn aansprakelijk voor de door 8 et 9 sont responsables des sommes avancées
Constructiv voorgeschoten bedragen en moeten de par Constructiv et doivent en justifier l'emploi.
aanwending ervan verantwoorden.
```

### constructiv-statutes-cao-2016 p-b748051207962f862a5d7edf (cited by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Artikel 11. De tegemoetkoming van Building your Article 11. L'intervention de Building your Benefits
Benefits, beoogd bij artikel 4 § 3, 3°, gebeurt telle que visée par l'article 4 § 3, 3° est faite
conform de wettelijke bepalingen ter zake. conformément aux dispositions légales qui
l'organisent.
```

### constructiv-statutes-cao-2016 p-e570f880d89cfb7acc5468ff (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Artikel 12 § 1. De controle en de administratieve, Article 12 § 1. Le contrôle et l'organisation
boekhoudkundige en financiële organisatie van de administrative, comptable et financière des
verrichtingen die betrekking, hebben op de opérations qui se rapportent aux avantages sociaux
toekenning van de bij artikel 4 § 1 en § 3 beoogde et aux interventions visés à l'article 4 § 1 et § 3,
sociale voordelen en tegemoetkomingen, worden sont confiés à « l'Office Patronal d'Organisation et
toevertrouwd aan de "Patronale Dienst voor de Contrôle des Régimes de Sécurité d'Existence »,
Organisatie en Kontrole van de association sans but lucratif, dont les statuts ont été
Bestaanszekerheidsstelsels", vereniging zonder publiés aux annexes du Moniteur belge
winstoogmerk, waarvan de statuten werden du 10 décembre 1987.
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 9/23
gepubliceerd in de bijlagen bij het Belgisch
Staatsblad van 10 december 1987.
```

### constructiv-statutes-cao-2016 p-a7ef5072fb66553f3f0b209e (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
§ 2. De uitvoering van wettelijke, reglementaire of § 2. L'exécution des dispositions légales,
conventionele opdrachten ter bestrijding van de réglementaires ou conventionnelles pour lutter
fiscale en sociale fraude en sociale dumping in de contre la fraude fiscale et sociale et contre le
sector. dumping social dans le secteur.
In dat kader kan Building your Benefits onder meer Dans ce cadre, Building your Benefits peut
overgaan tot het aanmaken en afleveren van een notamment procéder à la confection et à la
middel, al dan niet elektronisch, waarmee de délivrance d'un moyen, électronique ou non, qui
arbeiders die activiteiten uitoefenen die onder de permet d'identifier les ouvriers qui exercent des
bevoegdheid van het Paritair Comité voor het activités qui relèvent de la compétence de la
bouwbedrijf vallen, kunnen geïdentificeerd worden. Commission paritaire de la construction.
```

### constructiv-statutes-cao-2016 p-07bbb4237d6e59c0e094eba1 (cited by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
§ 3. De financiering van: § 3. Le financement:
1° de syndicale en socio-professionele vorming 1 ° de la formation syndicale et socio-
van de arbeiders uit de sector; professionnelle des ouvriers du secteur;
2° de vakantieaccomodatie van de arbeiders uit de 2° de l'accommodation de vacances des ouvriers
sector; du secteur;
3° een deel van het wettelijk vakantiegeld, zoals 3° d'une partie du pécule de vacances légal,
bepaald in artikel 65, § 2 van het koninklijk comme prévu par l'article 65, § 2, de l'arrêté
besluit van 28 juni 1971 houdende aanpassing royal du 28 juin 1971 adaptant et coordonnant
en coördinatie van de wetsbepalingen les dispositions légales relatives aux vacances
betreffende de jaarlijkse vakantie van de annuelles des travailleurs salariés (Moniteur
werknemers (Belgisch Staatsblad van 30 belge du 30 septembre 1971);
september 1971);
4° de informatieopdracht van werkgevers met 4° d'initiatives d'information à l'attention des
betrekking tot de toepassing van de wetten en employeurs portant sur l'application des lois et
sectorale conventies; des conventions sectorielles;
5° de bijdragen ten voordele van de inrichter van 5° les contributions en faveur de l'organisateur
sectorale pensioen- en des engagements de pension et de solidarité
solidariteitstoezeggingen op basis van de wet sectoriels pris en vertu de la loi du 28 avril
van 28 april 2003 betreffende de aanvullende 2003 relative aux pensions complémentaires et
pensioenen en het fiscaal stelsel ervan. De au régime fiscal de celles-ci. Les modalités de
```

### constructiv-statutes-cao-2016 p-316692654d636892dbb41bb8 (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
financieringsmodaliteiten van deze toezegging financement de cet engagement seront fixées
zullen vastgelegd worden in een dans une convention de gestion conclue entre
beheersovereenkomst gesloten tussen het le fonds de sécurité d'existence et
fonds voor bestaanszekerheid en de inrichter l'organisateur du régime social sectoriel de
van het sociaal sectoraal pensioenstelsel. pension.
De wijze van deelname van Constructiv in de Le mode de participation de Constructiv dans le
financiering van de onder artikel 4 § 3, 1° en 2° financement des objectifs visés sous l'article 4 § 3,
beoogde doelstellingen wordt vastgesteld in bij 1° et 2° est fixé dans des conventions collectives de
koninklijk besluit algemeen verbindend verklaarde, travail spécifiques, rendues obligatoires par arrêté
specifieke collectieve arbeidsovereenkomsten. royal.
```

### annual-holidays-laws-1971 p-854a518a695a7dc0d9d63e83 (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Art. 64. (Opgeheven) <W. 27-12-1973, art. 1>
```

### annual-holidays-laws-1971 p-236b7dc551bd03967a8ef356 (cited by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Art. 65. <W 2001-05-22/36, art. 8, 019; Inwerkingtreding : 01-01-2001> § 1. De Koning kan beslissen dat een deel van 8 % of van 6 %, begrepen in de jaarlijkse bijdrage van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, niet verschuldigd is door de werkgevers die dienen bij te dragen in een fonds voor bestaanszekerheid, zo de aan dat fonds verschuldigde bijdrage respectievelijk dient tot het toekennen hetzij van het dubbel vakantiegeld voor de tweede week, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek en het gewoon vakantiegeld voor de vierde week, hetzij van het dubbel vakantiegeld voor de tweede week, het gewoon of het dubbel vakantiegeld voor de derde week en het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek.
In dat geval stort het fonds voor bestaanszekerheid aan de instelling belast met de uitbetaling van het vakantiegeld aan de werknemers die tijdens het vakantiedienstjaar tewerkgesteld waren bij de werkgevers die dienen bij te dragen tot het Fonds, een bedrag gelijk aan het bij het eerste lid bedoelde deel van 8 % of van 6 %.
§ 2. De Koning kan beslissen dat het deel van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van voornoemde besluitwet van 28 december 1944 op de werkgevers die bijdrageplichtig zijn aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid niet toepasselijk is, wanneer de aan dat fonds verschuldigde bijdrage bestemd is voor de toekenning van het dubbel vakantiegeld voor de tweede vakantieweek, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek, het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek en het gewoon en dubbel vakantiegeld voor (de andere gelijkgestelde dagen dan de dagen ingevolge militieverplichtingen en staking). In dat geval stort het fonds voor bestaanszekerheid aan de instelling die belast is met het betalen van het vakantiegeld aan de werknemers die bij de aan dit fonds bijdrageplichtige werkgevers waren tewerkgesteld, het bedrag van de werkelijk geïnde bijdragen van het in het eerste lid bedoelde gedeelte van 10,27 %. <KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>
```

### annual-holidays-laws-1971 p-117e1743ebdb58517a591beb (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Art. 65bis. <ingevoegd bij W 1996-04-29/32, art. 137, Inwerkingtreding : 01-01-1999> De Rijksdienst voor Jaarlijkse vakantie neemt de bevoegdheden en taken over van het Nationaal Pensioenfonds voor mijnwerkers inzake de toepassing van de bepalingen betreffende de jaarlijkse vakantie, de bijkomende vakantie, het vakantiegeld en de kosteloze reisbiljetten van de mijnwerkers en gelijkgestelden.
```

### constructiv-statutes-cao-2016 p-9038edb5d8182f1d4d83f28b (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Artikel 4. De statuten van het fonds voor Article 4. Les statuts du fonds de sécurité
bestaanszekerheid, "Fonds voor bestaanszekerheid d'existence, dénommé «Fonds de sécurité
van de werklieden uit het bouwbedrijf - fbz-fse d'existence des ouvriers de la construction - fbz-fse
Constructiv" genaamd, opgericht bij beslissing van Constructiv», institué par décision du 29 septembre
29 september 1960 van het Paritair Comité voor het 1960 de la Commission paritaire de la construction,
bouwbedrijf, algemeen verbindend verklaard bij rendue obligatoire par arrêté royal du 25 octobre
koninklijk besluit van 25 oktober 1960, zoals 1960, telle que modifiée par des décisions et
gewijzigd bij latere algemeen verbindend verklaarde conventions collectives de travail rendues obligatoires
beslissingen en collectieve arbeidsovereenkomsten, ultérieurement, sont modifiés et coordonnés tels qu'ils
worden gewijzigd en gecoördineerd zoals figurent à l'annexe 2 de la présente convention
opgenomen in bijlage 2 bij deze collectieve collective de travail.
arbeidsovereenkomst.
```

### constructiv-statutes-cao-2016 p-2fdfba92833b0ebbe21c9624 (cited by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail
treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue
gesloten voor onbepaalde duur. pour une durée indéterminée.
```

### constructiv-statutes-cao-2016 p-4f97826d90cc980fe9736584 (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Artikel 6. Deze collectieve arbeidsovereenkomst Article 6. La présente convention collective de travail
kan slechts opgezegd worden volgens de ne peut être dénoncée que selon les modalités
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 2/23
,,/
modaliteiten voorzien bij de initiële beslissing tot prévues par la décision initiale d'institution du fonds
oprichting van het fonds voor bestaanszekerheid de sécurité d'existence dénommé {( Fonds de
genaamd "Fonds voor bestaanszekerheid van de sécurité d'existence des ouvriers de la construction ».
werklieden uit het bouwbedrijf'.
***** *****
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 3/23
Bijlage 1 bij de CAO van 30 juni Annexe 1 à la CCT du 30 juin 2016
2016 houdende wijziging en portant modification et
coördinatie van de statuten van coordination des statuts du Fonds
het Fonds voor bestaanszekerheid de sécurité d'existence des
van de werklieden uit het ouvriers de la construction - fbz-
bouwbedrijf - fbz-fse Constructiv fse Constructiv dans Ie cadre de
in het kader van de integratie van l'intégration des fonds sectoriels
de sectorfondsen
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-6ee9b98ca4e33f7e140a7fb4 (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-ad41b42967da3c1081679444 (cited by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,
paritaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
des statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor
construction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse
fonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen.
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-dbcd90176cb96568fdda19c1 (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 11 août 2017. Gegeven te Brussel, 11 augustus 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 30 juin 2016 Collectieve arbeidsovereenkomst van 30 juni 2016
Modification et coordination des statuts du ″Fonds de sécurité d’exis- Wijziging en coördinatie van de statuten van het ″Fonds voor
tence des ouvriers de la construction - fbz-fse Constructiv″ dans le bestaanszekerheid van de werklieden uit het bouwbedrijf -
cadre de l’intégration des fonds sectoriels (Convention enregistrée le fbz-fse Constructiv″ in het kader van de integratie van de
10 août 2016 sous le numéro 134501/CO/124) sectorfondsen (Overeenkomst geregistreerd op 10 augustus 2016
onder het nummer 134501/CO/124)
```

### royal-decree-2007-12-27-gazette p-8ab81a58ecbbef32588927c8 (cited by lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
Art. 26. § 1er. Pour l’application de l’article 30bis, § 3, alinéa 7, de la Art. 26. § 1. Voor de toepassing van artikel 30bis, § 3, zevende lid,
loi du 27 juin 1969 précitée, est considéré comme n’étant pas débiteur van de voornoemde wet van 27 juni 1969, wordt beschouwd geen
auprès de l’Office national de Sécurité social, l’employeur qui : schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale
Zekerheid, de werkgever die :
- a transmis à l’Office précité toutes les déclarations requises jusque et - aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezon-
y compris celles relatives à l’avant-dernier trimestre écoulé; den tot en met de aangiften betreffende het voorlaatste verlopen
kwartaal;
- n’est pas redevable de plus de 2.500,00 EUR en cotisations, - niet meer dan 2.500,00 EUR verschuldigd is als bijdragen, vermeer-
majorations, indemnités forfaitaires, intérêts de retard ou frais judiciai- deringen, vaste vergoedingen, nalatigheidsinteresten of gerechtskosten;
res;
- par dérogation au tiret qui précède, pour l’employeur ressortissant - in afwijking van het streepje dat voorafgaat, voor de werkgever die
à la Commission paritaire de la construction qui n’était pas redevable ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen
de cotisations au trimestre correspondant de l’année civile précédente, bijdragen verschuldigd was voor het overeenstemmend kwartaal van
avoir payé les provisions visées à l’article 34bis de l’arrêté royal du het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant artikel 34bis van het koninklijk besluit van 28 november 1969 in
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet
travailleurs. van 28 december 1944 betreffende de sociale zekerheid der werkne-
mers.
```

### royal-decree-2007-12-27-gazette p-1c4f02a717c577e3790389c5 (cited by lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
§ 2. Est considéré, pour l’application des mêmes articles, comme § 2. Voor de toepassing van dezelfde artikelen wordt beschouwd
n’étant pas débiteur auprès d’un Fonds de sécurité d’existence, geen schuldenaar te zijn ten overstaan van een Fonds voor bestaans-
l’employeur : zekerheid, de werkgever :
- qui ressortit à la commission paritaire de la construction (CP 124); - die valt onder bevoegdheid van het Paritair Comité voor het
bouwbedrijf (PC 124);
- pour lequel toutes les données relatives aux rémunérations brutes - waarvan alle gegevens betreffende de brutobezoldigingen van de
des travailleurs jusque et y compris l’avant dernier trimestre échu sont arbeiders tot en met het voorlaatste vervallen kwartaal ter beschikking
à disposition de l’Office Patronal d’Organisation et de Contrôle des zijn van de Patronale Dienst voor Organisatie voor Kontrole van de
régimes de sécurité d’existence (OPOC) soit du fait même que ces Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter
données sont à disposition via la Banque-Carrefour de la Sécurité beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze
sociale après qu’elles aient été transmises par l’employeur à l’O.N.S.S. door de werkgever via de Multifunctionele Aangifte (DmfA) aan de
via sa déclaration multifonctionnelle et validées par celui-ci, soit du fait RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat
que l’employeur, non soumis à la déclaration multifonctionnelle, ait de werkgever die niet aan de DmfA is onderworpen de vereiste
transmis à l’OPOC les déclarations exigées; aangiftes aan de PDOK heeft bezorgd;
- qui n’est pas redevable de plus de 70,00 EUR de cotisations dues - die niet meer dan 70,00 EUR verschuldigd is als verschuldigde
dans le régime des timbres fidélité et intempéries. bijdrage voor de financiering van de getrouwheids- en weerverlet-
zegels.
```

### royal-decree-2007-12-27-gazette p-c1389f33d91131c4ceb912d5 (context by lk-b62565af-c28c-4a48-b851-2e046f0a3d83)

```text
§ 3. Les dettes sociales propres d’un employeur se constituent : § 3. De eigen sociale schulden van een werkgever zijn gevormd door :
- des cotisations de sécurité sociale; - de socialezekerheidsbijdragen;
- des majorations de cotisations visées à l’article 28 de la loi précitée - de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van
du 27 juin 1969; 27 juni 1969;
- des indemnités forfaitaires visées aux articles 28, 29, 29bis et 30 de - de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de
la loi précitée du 27 juin 1969; voornoemde wet van 27 juni 1969;
- de l’indemnité forfaitaire visée à l’article 38, § 3quater de la loi du - de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van
29 juin 1981 établissant les principes généraux de la sécurité sociale des 29 juni 1981 houdende de algemene beginselen van de sociale
travailleurs salariés; zekerheid voor werknemers;
- des intérêts de retard visés à l’article 28 de la loi précitée du - de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van
27 juin 1969; 27 juni 1969;
- des éventuels frais judiciaires. - de eventuele gerechtelijke kosten.
CHAPITRE IV. — Réduction de l’amende HOOFDSTUK IV. — Vermindering van de boete
re
Section 1 . — Impôts Afdeling 1. — Belastingen
```

### royal-decree-2007-12-27-gazette p-92e4333acd28048dc16af88c (context by lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
§ 2. Lorsque, conformément à l’article 24, le montant versé est affecté, § 2. Wanneer overeenkomstig artikel 24 het gestorte bedrag geheel of
en tout ou en partie, au paiement de dettes qui concernent les gedeeltelijk wordt aangewend tot betaling van schulden inzake socia-
cotisations de sécurité sociale, l’Office national en avise le demandeur lezekerheidsbijdragen, geeft de Rijksdienst binnen de in § 1 vastge-
dans le délai fixé au § 1er et lui fournit en outre toutes les données stelde termijn daarvan kennis aan de aanvrager en verstrekt hem
concernant les dettes apurées. bovendien alle gegevens omtrent de aangezuiverde schulden.
```

### social-affairs-various-provisions-act-2018-12-21 p-ea5f2c2593665d0818c15675 (context by lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
Art. 46. In artikel 30ter van dezelfde wet worden de volgende wijzigingen aangebracht :
1° in paragraaf 2, zevende lid, gewijzigd bij de wet van 20 juli 2015, worden tussen de woorden "in zijn hoedanigheid van werkgever." en de woorden "De Koning stelt hiervan een lijst op.", de volgende zinnen ingevoegd :
"Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid de werkgever voor wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.";
2° er wordt een paragraaf 3/1 ingevoegd, luidende :
" § 3/1. Voor de toepassing van paragraaf 2, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle vereiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
Voor de toepassing van diezelfde bepaling wordt niet beschouwd als schuldenaar ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die onder de bevoegdheid valt van het paritair comité voor de bewakings- en/of toezichtsdiensten (PC 317), ongeacht of hij al dan niet door de minister van Binnenlandse Zaken gemachtigd is om op te treden;
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds, doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd;
- die niet meer dan 900,00 EUR verschuldigd is als bijdrage aan dit Fonds.".
```

### social-affairs-various-provisions-act-2018-12-21 p-b5514dc807f32bfd18592e47 (cited by lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
Art. 47. In artikel 26 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, worden de paragrafen 1, 2 en 2/1 opgeheven.
```

### social-affairs-various-provisions-act-2018-12-21 p-19e6e3e29e0d8d0725a9f941 (cited by lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
Art. 48. Dit hoofdstuk treedt in werking op de eerste dag van het kwartaal dat volgt op het kwartaal waarin het is bekendgemaakt in het Belgisch Staatsblad.
HOOFDSTUK 6. - Gelegenheidswerknemers in de sector van de begrafenisondernemingen
Afdeling 1. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### social-affairs-various-provisions-act-2018-12-21 p-22e0ec8992290ba1bcadcb59 (context by lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
Art. 49. In de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, laatstelijk gewijzigd bij de wet van 18 juli 2018, wordt een artikel 2/4 ingevoegd, luidende :
"Art. 2/4. De toepassing van de wet wordt uitgebreid naar de gelegenheidswerknemers tewerkgesteld bij een werkgever die ressorteert onder het paritair comité voor de begrafenisondernemingen.
Worden in de zin van dit artikel als gelegenheidswerknemers beschouwd : de werknemers die in de sector van de begrafenisondernemingen ter gelegenheid van een overlijden, occasioneel in dienst genomen worden en verbonden zijn door een arbeidsovereenkomst van bepaalde duur of voor een duidelijk omschreven werk. Het gaat daarbij uitsluitend om de werknemers die :
- taken als bode verrichten, transporten verzorgen, opbaringen verzorgen, een rouwkapel plaatsen, het onthaal in het rouwcentrum verzorgen en/ of bij de koffietafel helpen;
- de kist met het stoffelijk overschot of de urne met de as van de overledene dragen en in de (ceremonie)wagen plaatsen, de nabestaanden begeleiden en/of de (ceremonie)wagen besturen en net houden.
Voor deze werknemers geldt een verplichte tijdregistratie met opgave van het tijdstip van het begin en van het einde van de prestaties in de dimona.
Afdeling 2. - Wijziging van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels
```

### social-affairs-various-provisions-act-2018-12-21 p-d633d2e443f7a3192217760a (context by lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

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
Dossiernummer : 2018122149
Naar boven
Naar boven
```

### social-affairs-various-provisions-act-2018-12-21 p-b79c4f6a784a8010e5e0635b (cited by lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
Titel
2018206244
21 DECEMBER 2018. - Wet houdende diverse bepalingen inzake sociale zaken
Bron: Sociale Zekerheid
Publicatie: 17 januari 2019
Nummer: 2018206244
bladzijde: 5806
Dossiernummer: 2018-12-21/49
Inwerkingtreding : 27 januari 2019
Deze tekst heeft de volgende teksten gewijzigd:
2012021152 2018204734 2001022466 2002022901 2006202312 1996022170 1970060309 1971041001 2012021092 2007003609 1967070305 1981001048 1996012650 1969062710 2015205102 2017202167 2010A09589 2002021488
```

### social-affairs-various-provisions-act-2018-12-21 p-84219ab7ccd25428c0ee74f2 (context by lk-b62565af-c28c-4a48-b851-2e046f0a3d83, lk-c75d68a8-10fe-4a24-a585-b6a33eb1a7db)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### dimona-royal-decree-2002-recopy-2026-12 p-ac61e8c9cd0d57003c5f7a6f (context by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 9quater. <ingevoegd b ij W 2005-07-20/41, art. 101 ; Inwerkingtreding : 01-07-2005> De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, binnen welke termijn een DIMONA kan worden geannuleerd.
```

### dimona-royal-decree-2002-recopy-2026-12 p-57812c220f75e7d72eb72edd (cited by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 9quinquies.<ingevoegd bij KB 2006-07-01/62, art. 1; Inwerkingtreding : 01-07-2006> Wanneer een [2 werknemer]2 wordt tewerkgesteld voor een langere dagelijkse periode dan deze aangekondigd in de onmiddellijke aangifte van tewerkstelling die in het begin van de dag wordt gedaan, moet de werkgever de gegevens aanpassen betreffende de arbeidstijd, zoals deze worden beoogd bij [2 artikel 5bis, § 2, 2°, en § 3, eerste lid, 1°, artikel 6, 6°, 2° en artikel 7/1, tweede lid]2, uiterlijk binnen de periode van acht uur die op het in, de initiële aangifte voorziene einduur volgt. Wanneer het initieel aangekondigde einduur tussen 20 en 24 uur valt, heeft de werkgever de tijd tot acht uur van de volgende kalenderdag.
----------
(1)<W 2013-11-11/01, art. 4, 012; Inwerkingtreding : 01-10-2013; zie ook 2013-11-11/01, art. 7>
(2)<W 2016-12-01/13, art. 2,4°, 016; Inwerkingtreding : 16-12-2016>
```

### dimona-royal-decree-2002-recopy-2026-12 p-9dd12d31cd14815684a030bc (context by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 9sexies. <ingevoegd bij KB 2006-07-01/62, art. 2; Inwerkingtreding : 01-07-2006> Een DIMONA-aangifte kan tot het einde van de kalenderdag waarop deze betrekking heeft worden geannuleerd.
Als de DIMONA-aangifte sloeg op een periode die twee kalenderdagen of meer bestrijkt, dient deze te worden geannuleerd uiterlijk op het einde van de eerste kalenderdag van de prestatie dat was voorzien.
```

### dimona-royal-decree-2002-recopy-2026-12 p-071a909650e11a48bed6edf4 (context by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :
1° de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2° een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002-recopy-2026-12 p-259f507f60119ae7f872150c (cited by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 5bis.[1 § 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2
§ 2. De werkgever die ressorteert onder het Paritair Comité [3 voor het tuinbouwbedrijf, het paritair comité voor de landbouw, het paritair comité voor de begrafenisondernemingen]3 of onder het paritair comité voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° het tijdstip van het begin van de prestatie;
2° het tijdstip van het einde van de prestatie.
§ 3. [2 De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;
2° ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok.
Een dagblok stemt overeen met prestaties van 6 uur en meer.
De werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comité voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comité van de gebruiker vermelden.]2 ]1
[3 § 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren.]3
----------
(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>
(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>
(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>
```

### dimona-royal-decree-2002-recopy-2026-12 p-c853d16bdc6bb72302deda07 (cited by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 6.[1 § 1.]1 Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :
1° de datum van aanvang van tewerkstelling bij de gebruiker;
2° de datum van het einde van de tewerkstelling bij de gebruiker;
3° het nummer waaronder de gebruiker is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
4° het nummer van het Paritair Comité voor de uitzendarbeid;
5° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :
1° het tijdstip van het begin van de prestaties;
2° het tijdstip van het einde van de prestaties.) <KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>
[1 § 2. In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comité voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee.
Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in § 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int.]1
----------
(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>
```

### dimona-royal-decree-2002-recopy-2026-12 p-43466fcadae227899e930923 (context by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 7.Samen met de gegevens opgesomd in de artikelen 4 tot en met 6, deelt de werkgever voor de personen, bedoeld in artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de volgende gegevens mee :
1° een aanduiding van de hoedanigheid van student;
2° het adres van de plaats van de uitvoering van de overeenkomst, indien dit adres verschilt van (het adres van de maatschappelijke zetel van de werkgever dat in de Kruispuntbank van Ondernemingen wordt ingeschreven); <KB 2005-10-14/38, art. 4, 007; Inwerkingtreding : 01-07-2006>
3° de datum van het einde van de uitvoering van de overeenkomst.
[2 4° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, waarop de student zal worden tewerkgesteld.]2
----------
(1)<W 2011-07-28/07, art. 3, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2016-12-01/13, art. 2,1°, 016; Inwerkingtreding : 01-12-2016>
```

### dimona-royal-decree-2002-recopy-2026-12 p-2ab64161192e2c7cd12e682d (cited by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 7/1. [1 De werkgever die flexi-jobwerknemers tewerkstelt als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, deelt voor deze werknemers per kwartaal dat vervat is in de duurtijd van de arbeidsovereenkomst, de gegevens mee opgesomd in artikel 4, aangevuld met de hoedanigheid van flexi-jobwerknemer.
Gaat het om een arbeidsovereenkomst van bepaalde duur die mondeling wordt gesloten, dan worden de gegevens opgesomd in artikel 4 meegedeeld per dag, aangevuld met de hoedanigheid van flexi-jobwerknemer en het tijdstip van het begin en einde van de prestatie.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 23, 015; Inwerkingtreding : 01-12-2015>
```

### dimona-royal-decree-2002-recopy-2026-12 p-65ade6229837ffa353b2111d (context by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 7/2. [1 Samen met de gegevens opgesomd in artikel 4, deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee, niet vroeger dan 15 dagen voor het begin van elk kwartaal:
1° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17, § 1, derde lid, van voormeld koninklijk besluit van 28 november 1969, waarop de werknemer zal worden tewerkgesteld;
2° de datum van indiensttreding en de datum van uitdiensttreding van de werknemer per kwartaal;
3° de aard van de gewerkte prestatie van de werknemer zoals bedoeld in artikel 17, § 1, eerste lid, 2°, of in het derde lid, 1° en 2°, van voormeld koninklijk besluit van 28 november 1969, volgens de door de Rijksdienst voor Sociale Zekerheid bepaalde modaliteiten.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij KB 2021-12-23/09, art. 4, 022; Inwerkingtreding : 01-01-2022>
```

### royal-decree-2007-12-27 p-94e2e806a167a104d669eeb5 (context by lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c)

```text
artikel 30ter, § 7, tweede lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders en van het koninklijk besluit van 26 december 1998 tot
uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en
van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders, blijven onverminderd geldig voor de toepassing van de
artikelen 30 en 31.
```

### royal-decree-2007-12-27 p-e7c80fe78423304a83701d7e (cited by lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c, lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a)

```text
Art. 38. In afwijking van artikel 1, zijn, voor de periode van 1 januari 2008 tot 31 mei 2009, de werkzaamheden
bedoeld in artikel 30bis, § 7 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders, de werkzaamheden die onder de werkingssfeer van
het Paritair Comité voor het bouwbedrijf vallen.
```

### royal-decree-2007-12-27 p-b10b1b65eda8deb8a7c67144 (cited by lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c, lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a)

```text
Art. 39. De aannemer op wie de opdrachtgever een beroep heeft gedaan en die op basis van schriftelijk
afgesloten overeenkomsten gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van artikel 38 niet
moesten worden meegedeeld, moet de in artikelen 30 en 31 bedoelde inlichtingen verstrekken voor 1 augustus
2009, voor zover deze werken niet zullen zijn beëindigd voor 1 oktober 2009.
HOOFDSTUK VII. - Wijzigingsbepalingen.
```

### royal-decree-2007-12-27-gazette p-9674497521a564b369e80853 (context by lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a)

```text
Art. 40. Un article 2bis rédigé comme suit, est inséré dans l’arrêté Art. 40. In het koninklijk besluit van 28 mei 2003 tot vaststelling van
royal du 28 mai 2003 fixant le montant du droit d’inscription à la het bedrag van het inschrijvingsrecht voor de Kruispuntbank van
Banque-Carrefour des Entreprises en tant qu’entreprise commerciale ou Ondernemingen als handels- of ambachtsonderneming, en de vergoe-
artisanale, et la rémunération des guichets d’entreprises agréés, modifié ding van de erkende ondernemingsloketten, gewijzigd bij de besluiten
par les arrêtés des 5 juin et 21 septembre 2004 et 22 décembre 2005 : van 5 juni en 21 september 2004 en 22 december 2005, wordt een artikel
2bis ingevoegd, dat luidt als volgt :
« Art. 2bis. La rémunération perçue par le guichet d’entreprise pour « Art. 2bis. De door het ondernemingsloket geïnde vergoeding voor
introduire la demande visée à l’article 3 de l’arrêté royal du het indienen van de aanvraag bedoeld in artikel 3 van het koninklijk
27 décembre 2007 portant exécution des articles 400, 401, 403, 404 et 406 besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401,
du Code des impôts sur les revenus 1992 et de l’article 30bis de la loi du 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en
27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la van artikel 30bis van de wet van 27 juni 1969 tot herziening van de
sécurité sociale des travailleurs, est fixée à 30,00 euros, T.V.A. com- besluitwet van 28 december 1944 betreffende de maatschappelijke
prise. » zekerheid der arbeiders, wordt bepaald op 30,00 euro, BTW inbegre-
pen. »
66290 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
```

### royal-decree-2007-12-27 p-4c7bf5b17adb506b2b6945a7 (context by lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a)

```text
Art. 40. In het koninklijk besluit van 28 mei 2003 tot vaststelling van het bedrag van het inschrijvingsrecht voor
de Kruispuntbank van Ondernemingen als handels- of ambachtsonderneming, en de vergoeding van de erkende
ondernemingsloketten, gewijzigd bij de besluiten van 5 juni en 21 september 2004 en 22 december 2005, wordt
een artikel 2bis ingevoegd, dat luidt als volgt :
" Art. 2bis. De door het ondernemingsloket geïnde vergoeding voor het indienen van de aanvraag bedoeld in
```


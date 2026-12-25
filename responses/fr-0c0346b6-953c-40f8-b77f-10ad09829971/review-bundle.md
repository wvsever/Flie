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
  "seconds": 15.0,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 }
]
```

## lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7

- inputSha256: `e94275a4e12feca65d3b9b5af14d4461d2114c334824fdd1fc90c2fdd7e08d3f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c4b8ac99435bf3180f9c0d1a (context), flemish-energy-decree-2010/p-00c8c9861e5cd9fa2d488979 (cited), flemish-energy-decree-2010/p-1c21b3189328d1713448b03a (context), flemish-energy-decree-2010/p-59158106302db4e3645b9a91 (context), flemish-energy-decree-2010/p-c381791c9aef7f416c1ded18 (cited), flemish-energy-decree-2010/p-c823be2aa94c14e14611c5a3 (cited), flemish-energy-decree-2010/p-cff158f23aea70e774ff564a (cited), flemish-energy-decree-2010/p-cea9718b9d51d70189c5fb6a (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7","kind":"financial","title":"Historical Energiebesluit battery premium (art. 7.14.1, § 6): VEKA granted the stationary battery premium to investors in Flemish buildings connected to a private distribution network permitted under Energy Decree art. 4.7.1, § 2, first paragraph, 1°, with the substantive premium conditions applied correspondingly; ended: granted only up to and including 31 March 2023","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-00c8c9861e5cd9fa2d488979","versionId":"1465047","versionStart":"2023-02-06","quote":"§6. Het VEKA kent aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premie, vermeld in paragraaf 1, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c381791c9aef7f416c1ded18","versionId":"1465047","versionStart":"2023-02-06","quote":"De premie wordt toegekend tot en met 31 maart 2023."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-c381791c9aef7f416c1ded18","versionId":"1465047","versionStart":"2023-02-06","quote":"Onder de voorwaarden vermeld in de Verordening 1407/2013/EU voert het Vlaamse Gewest een premie voor een nieuwe stationaire installatie voor elektrochemische opslag van elektriciteit in."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-c381791c9aef7f416c1ded18","versionId":"1465047","versionStart":"2023-02-06","quote":"Het VEKA verleent die premie binnen de perken van de op de uitgavenbegroting voor dat jaar ingeschreven middelen en van de middelen van het Energiefonds en tot het budget is opgebruikt aan de volgende personen:"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-c381791c9aef7f416c1ded18","versionId":"1465047","versionStart":"2023-02-06","quote":"1° natuurlijke personen, met inbegrip van de natuurlijke personen die koopman zijn of een zelfstandig beroep uitoefenen, die eigenaar of lessee zijn van een decentrale productie-installatie voor elektriciteit om een stationaire installatie voor elektrochemische opslag aan te schaffen"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-c823be2aa94c14e14611c5a3","versionId":"1465047","versionStart":"2023-02-06","quote":"Indienstname 2021 2022 1/01/2023-31/03/2023"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-cff158f23aea70e774ff564a","versionId":"1465047","versionStart":"2023-02-06","quote":"§ 3. De stationaire installatie voor elektrochemische opslag van elektriciteit komt in aanmerking voor de premie, vermeld in paragraaf 1, als ze voldoet aan al de volgende technische voorwaarden:"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-cea9718b9d51d70189c5fb6a","versionId":"1465047","versionStart":"2023-02-06","quote":"De volledige aanvraag van de premie wordt uiterlijk negen maanden na de datum van de indienstname ingediend bij het VEKA"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-cea9718b9d51d70189c5fb6a","versionId":"1465047","versionStart":"2023-02-06","quote":"In afwijking van het eerste lid kan voor stationaire installaties voor elektrochemische opslag van elektriciteit die in 2021 in gebruik werden genomen de volledige aanvraag van de premie, vermeld in het eerste lid, uiterlijk vijftien maanden na de datum van de indienstname worden ingediend bij het VEKA."}],"actor":{"text":"VEKA (granting authority); the beneficiary is the investor in a building in the Flemish Region connected to a private distribution network permitted under Energy Decree art. 4.7.1, § 2, first paragraph, 1°.","evidenceIds":["e1"]},"action":{"text":"Historical: granted, up to and including 31 March 2023, the § 1 premium for a new stationary electrochemical electricity-storage installation to such investors; the substantive premium conditions applied correspondingly ('van overeenkomstige toepassing').","evidenceIds":["e1","e2"]},"conditions":[{"text":"The building is in the Flemish Region and connected to a private distribution network referred to in Energy Decree of 8 May 2009 art. 4.7.1, § 2, first paragraph, 1° (distribution inherent in and ancillary to a wider set of services); a connection alone does not establish eligibility.","evidenceIds":["e1"]},{"text":"The substantive conditions of the premium apply correspondingly, including: the de minimis conditions of Regulation (EU) No 1407/2013; grant within the yearly budget and the Energy Fund until the budget is used up; and the § 3 technical and installation conditions of the storage installation.","evidenceIds":["e1","e3","e4","e7"]},{"text":"Under § 1 the premium is granted to natural persons (including traders and self-employed persons) who own or lease a decentralised electricity-production installation. Whether and how this beneficiary condition applies correspondingly to a § 6 'investor' is not settled by the text and stays unknown.","evidenceIds":["e1","e5"]}],"timing":[{"text":"Premium granted only up to and including 31 March 2023; the § 2 amounts cover installations commissioned in 2021, in 2022 and from 1 January to 31 March 2023. Closed for later installations.","evidenceIds":["e2","e6"]},{"text":"Complete application at VEKA within nine months of the commissioning date (date of the AREI inspection report); for installations commissioned in 2021, within fifteen months.","evidenceIds":["e8","e9"]}],"limitations":["Archived article 7.14.1., publisher version 1465047; start metadata 2023-02-06T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Historical scheme, not current battery subsidy entitlement.","Version 1465047 is the only archived version of art. 7.14.1.","The repayment duty of the premium recipient (art. 7.14.1, § 5, first paragraph) is stated in lk-a0a594df-6652-4414-b536-60632d790f15, the separate notification duty of owner, lessee and leasing company (§ 5, second paragraph) in lk-6a3d7de6-f644-4952-a6f4-b80029b43e8e, and the general application deadline in lk-a908c15e-76da-4c3b-82a9-1f5e07d8b632; they are not restated here. The § 2 amounts and the 40% cap are not restated.","Energy Decree art. 4.7.1 is archived only in the version from 2026-03-21; the wording in force during 2021 to March 2023 was not read and stays unknown.","Relevance to Flie: historical; the scheme grants no new rights to a construction company."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-06","evidenceIds":["e1","e2"],"note":"Start of the only archived Codex Vlaanderen version of art. 7.14.1. The premium table covers installations commissioned from 2021, so an earlier wording applied before this date; it is not archived."},"applicationUntil":{"status":"KNOWN","value":"2023-04-01","evidenceIds":["e2","e6"],"note":"Exclusive. The premium is granted up to and including 31 March 2023. Files for installations commissioned by then could still be completed within the application period of § 4 (see lk-a908c15e-76da-4c3b-82a9-1f5e07d8b632)."},"verifiedOn":"2026-12-24"}}
```

## lk-c3ff1747-3904-4137-9f02-09acd500b88f

- inputSha256: `b564efb520ab52f546ab446c63055f84aeebf841adc9d951aa7d147a43b195e0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-548792c22869b91fb5037903 (context), flemish-energy-decree-2010/p-340f1787b5a6bce02506ad24 (cited), flemish-energy-decree-2010/p-e750025e269678049f07e8e4 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3ff1747-3904-4137-9f02-09acd500b88f","kind":"deadline","title":"Flemish Energiebesluit: Specified energy premiums invoice lookback (version from 1 January 2027)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-340f1787b5a6bce02506ad24","versionId":"1545978","versionStart":"2027-01-01","quote":"De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e2","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e3","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."}],"actor":{"text":"Energy premium applicant","evidenceIds":["e1"]},"action":{"text":"For the enumerated premiums, invoices must be dated within the 24-month period preceding the application date","evidenceIds":["e1"]},"exceptions":[{"text":"For applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027, arts. 6.4.1/5/2 and 6.4.1/6 as in force on 31 December 2026 keep applying (art. 66 of the decree of 29 May 2026).","evidenceIds":["e3"]}],"timing":[{"text":"24 months before application date","evidenceIds":["e1"]},{"text":"This version applies from 1 January 2027 (art. 69 of the decree of 29 May 2026, which brings its arts. 17, 18 and 26 into force on that date).","evidenceIds":["e2"]}],"limitations":["Successor of lk-b1db21a5-1ca3-4300-a568-eb03c0f8be64 for publisher version 1545978 (from 2027-01-01), the version that replaces the one the earlier proposition quotes. Comparison with the current version: the quoted wording is unchanged. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 29 May 2026 on various energy and climate provisions (Gazette 10 July 2026, numac 2026005059), read on 9 December 2026.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-energy-climate-amending-decree-2026-05-29 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1","e2"],"note":"Start of art. 6.4.1/6 of the Energiebesluit as changed by art. 18 of the decree of 29 May 2026, which enters into force on 1 January 2027 (art. 69 of that decree). An earlier version applies until 31 December 2026 and stays applicable to some older applications (art. 66)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ffd6353d-e799-4525-a826-e03746455450

- inputSha256: `44e5e80787c6c798eddb020ffb6dbda8d5dcca843324bd2e4751d75b7e2da032`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-e750025e269678049f07e8e4 (context), flemish-energy-decree-2010/p-db54228601a030646c1d5822 (cited), flemish-energy-decree-2010/p-10eb82579f033fdb77ad00d2 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ffd6353d-e799-4525-a826-e03746455450","kind":"prohibition","title":"Flemish Energiebesluit: Pre-July 2025 invoice reuse restriction (version from 1 January 2027)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-db54228601a030646c1d5822","versionId":"1545978","versionStart":"2027-01-01","quote":"Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een premie als vermeld in deze onderafdeling, of een tegemoetkoming als vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht vóór 1 juli 2025, te berekenen, en waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling."},{"id":"e2","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e3","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."}],"actor":{"text":"Applicant for a similar energy premium","evidenceIds":["e1"]},"action":{"text":"Cannot reuse invoices or invoice portions already taken into account for the identified premium or housing allowance where the prior application was submitted before 1 July 2025","evidenceIds":["e1"]},"exceptions":[{"text":"For applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027, arts. 6.4.1/5/2 and 6.4.1/6 as in force on 31 December 2026 keep applying (art. 66 of the decree of 29 May 2026).","evidenceIds":["e3"]}],"timing":[{"text":"This version applies from 1 January 2027 (art. 69 of the decree of 29 May 2026, which brings its arts. 17, 18 and 26 into force on that date).","evidenceIds":["e2"]}],"limitations":["Successor of lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1 for publisher version 1545978 (from 2027-01-01), the version that replaces the one the earlier proposition quotes. Comparison with the current version: the quoted wording is unchanged. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 29 May 2026 on various energy and climate provisions (Gazette 10 July 2026, numac 2026005059), read on 9 December 2026.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-energy-climate-amending-decree-2026-05-29 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1","e2","e3"],"note":"Future rule: start of the version of Art. 6.4.1/6 of the Energy Order of 19 November 2010 from 1 January 2027, the date Art. 69 of the Decree of 29 May 2026 sets for its Arts. 17 and 18. According to the record the quoted words are the same in the version before, so the restriction already applies until then (lk-2d4d15d5-8af6-4911-8a62-0c52edc64ea1). Art. 66 keeps the older text for certain applications made before 1 January 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-c4b8ac99435bf3180f9c0d1a (context by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
§ 5. De persoon vermeld in paragraaf 1, tweede lid, 1° of 2°, stort de premie terug als de stationaire installatie voor elektrochemische opslag van elektriciteit binnen tien jaar na de aanmelding wordt vervreemd, behalve in geval van eigendomsoverdracht van het onroerend goed, of als de leasing binnen tien jaar na de start van de leasing wordt beëindigd. De premie moet eveneens worden teruggestort als niet voldaan is aan de voorwaarden, vermeld in paragraaf 3, eerste lid.
De eigenaar, de lessee en de leasemaatschappij in kwestie van de stationaire installatie voor elektrochemische opslag van elektriciteit brengen het VEKA op de hoogte als de eigendom of de leasing wordt beëindigd als vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-00c8c9861e5cd9fa2d488979 (cited by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
§6. Het VEKA kent aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premie, vermeld in paragraaf 1, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-1c21b3189328d1713448b03a (context by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
§ 1. Het E-peil van een nieuwe EPW-eenheid bedraagt niet meer dan :
1° E100, als de stedenbouwkundige vergunning aangevraagd is voor 1 januari 2010;
2° E80, als de melding gedaan is of de stedenbouwkundige vergunning aangevraagd is vanaf 1 januari 2010;
3° E70, als de melding gedaan is of de stedenbouwkundige vergunning aangevraagd is vanaf 1 januari 2012;
4° E60, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2014.
5° E50, als de melding gedaan wordt of de de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2016;
6° E40, als de melding gedaan wordt of de de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018;
7° E35, als de melding gedaan wordt of de de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2020;
8° E30, als de melding gedaan wordt of de de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2021.
```

### flemish-energy-decree-2010 p-59158106302db4e3645b9a91 (context by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
1° waterrijke gebieden, tenzij is aangetoond dat de oogst van de grondstoffen noodzakelijk is voor het behoud of beheer van het waterrijke gebied;
2° land dat na 1 januari 2008 is geconverteerd van waterrijk gebied naar andere (drogere) ecosystemen;
3° hout uit productiebossen (inclusief houtplantages) die vanaf 1 januari 2008 zijn aangelegd door middel van conversie van (semi) natuurlijke bossen;
4° rondhout uit een bos met een rotatieperiode van meer dan veertig jaar, tenzij er gedocumenteerd bewijs is dat alleen een beperkt deel van de waarde van het gekapte hout (i.e. op volumebasis minder dan de helft van het gekapte rondhout op jaarbasis) gebruikt wordt voor de productie van bio-energie (exclusief dunningshout);
5° stronken, met uitzondering van de stronken die om een andere reden dan de hout- of biomassaproductie moeten worden verwijderd, zoals bijvoorbeeld voor de aanleg van wegen;
6° houtblokken die geschikt zijn voor verzaging conform de lokale gangbare standaard.
De minister kan nadere regels vastleggen betreffende de manier waarop aangetoond kan worden dat aan de voorwaarden 1° tot en met 6°, vermeld in het eerste lid, wordt voldaan, en legt dit ministerieel besluit voorafgaand aan de ondertekening als mededeling voor aan de Vlaamse Regering.
§ 1/8. ...
§ 1/9. ....
§ 1/10. Bij het gebruik van biomassa wordt uitgegaan van beste praktijken voor de instandhouding of verbetering van de bodem en de bodemkwaliteit met het oog op de productie of de beheerdoelstellingen die zijn vastgelegd in een toezicht- of beheerplan van de exploitanten of de bevoegde autoriteit.
De minister kan nadere regels vastleggen betreffende de afbakening van beste praktijken zoals vermeld in het eerste lid, en legt dit ministerieel besluit voorafgaand aan de ondertekening als mededeling voor aan de Vlaamse Regering.
```

### flemish-energy-decree-2010 p-c381791c9aef7f416c1ded18 (cited by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
§ 1. In dit artikel wordt verstaan onder stationaire installatie voor elektrochemische opslag van elektriciteit: een vast opgestelde installatie die bestaat uit een of meer elektrochemische cellen waarmee elektrische energie wordt afgenomen van het netwerk of de binneninstallatie waaraan ze gekoppeld is, om die elektrische energie op een later moment terug te voeden aan het netwerk of de binneninstallatie waaraan ze gekoppeld is.
Onder de voorwaarden vermeld in de Verordening 1407/2013/EU voert het Vlaamse Gewest een premie voor een nieuwe stationaire installatie voor elektrochemische opslag van elektriciteit in. Het VEKA verleent die premie binnen de perken van de op de uitgavenbegroting voor dat jaar ingeschreven middelen en van de middelen van het Energiefonds en tot het budget is opgebruikt aan de volgende personen:
1° natuurlijke personen, met inbegrip van de natuurlijke personen die koopman zijn of een zelfstandig beroep uitoefenen, die eigenaar of lessee zijn van een decentrale productie-installatie voor elektriciteit om een stationaire installatie voor elektrochemische opslag aan te schaffen, op voorwaarde dat die wordt aangesloten op het elektriciteitsdistributienet in het Vlaamse Gewest;
2° natuurlijke personen, met inbegrip van de natuurlijke personen die koopman zijn of een zelfstandig beroep uitoefenen, die eigenaar of lessee zijn van een decentrale productie-installatie voor elektriciteit om een stationaire installatie voor elektrochemische opslag te leasen, op voorwaarde dat de ze gedomicilieerd zijn in het Vlaamse Gewest, de installatie wordt aangesloten op het elektriciteitsdistributienet in het Vlaamse Gewest en het leasecontract een periode van minstens tien jaar omvat.
Per gebouw kan maximaal één premie, als vermeld in het tweede lid, elke tien jaar worden toegekend, met uitzondering van het geval van een eigendomsoverdracht van een onroerend goed waarbij voorafgaand aan de eigendomsoverdracht de installatie werd verwijderd. De premie wordt toegekend tot en met 31 maart 2023.
```

### flemish-energy-decree-2010 p-c823be2aa94c14e14611c5a3 (cited by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
§ 2. De premie voor de aankoop of leasing van een stationaire installatie voor elektrochemische opslag van elektriciteit bedraagt:
Indienstname 2021 2022 1/01/2023-31/03/2023
0 tot 4 kWh €300 €225 €150
4 tot 6 kWh €300 €187,50 €125
6 tot en met 9 kWh €250 €150 /
De premie wordt berekend op basis van de geïnstalleerde capaciteit van de stationaire installatie voor elektrochemische opslag van elektriciteit uitgedrukt in kilowattuur voor de eerste 4 kilowattuur, en wordt verhoogd op basis van extra geïnstalleerde capaciteit van de stationaire installatie voor elektrochemische opslag van elektriciteit uitgedrukt in kilowattuur bovenop de eerste 4 kilowattuur en tot maximaal 6 kilowattuur. In 2021 en 2022 wordt de premie nogmaals verhoogd op basis van extra geïnstalleerde capaciteit van de stationaire installatie voor elektrochemische opslag van elektriciteit uitgedrukt in kilowattuur bovenop de 6 kilowattuur en dit tot maximaal 9 kilowattuur. De premie bedraagt maximaal 2550 euro in 2021, 1725 euro in 2022 en 850 euro vanaf 1 januari 2023 tot en met 31 maart 2023. De premie kan echter nooit meer bedragen dan 40% van de investeringskosten.
In geval van aankoop, worden onder de investeringskosten, vermeld in het eerste lid, volgende kosten verstaan:
1° de aankoopprijs van de stationaire installatie voor elektrochemische opslag, inclusief btw;
2° de installatie- en plaatsingskosten van de stationaire installatie voor elektrochemische opslag;
3° de kostprijs van de omvormer. In het geval van een hybride omvormer voor zowel een productie-installatie op basis van zonne-energie en installatie voor elektrochemische opslag van elektriciteit, wordt voor premieaanvragen ingediend tot en met 31 december 2021 50% van de kostprijs van de omvormer in rekening gebracht.
In geval van leasing worden onder de investeringskosten, vermeld in het eerste lid, de totale leasingkosten verstaan gedurende de eerste tien jaar van het leasecontract.
```

### flemish-energy-decree-2010 p-cff158f23aea70e774ff564a (cited by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
§ 3. De stationaire installatie voor elektrochemische opslag van elektriciteit komt in aanmerking voor de premie, vermeld in paragraaf 1, als ze voldoet aan al de volgende technische voorwaarden:
1° de afname en injectie van elektriciteit kunnen apart worden gemeten;
2° ze beschikt over een tweerichtingscommunicatie-interface en heeft de mogelijkheid om het laad- en ontlaadvermogen van de stationaire installatie voor elektrochemische opslag van elektriciteit te sturen in functie van de tijd of op basis van externe signalen;
3° ze wordt niet als een klassieke loodbatterij met waternavulmogelijkheid beschouwd.
De stationaire installatie voor elektrochemische opslag van elektriciteit komt in aanmerking voor de premie, vermeld in paragraaf 1, als ze naast de technische voorwaarden, vermeld in het eerste lid, ook voldoet aan al de volgende voorwaarden:
1° ze is geïnstalleerd door een elektrotechnisch installateur;
2° ze is gekeurd en de aanvrager beschikt over een keuringsbewijs waarin het merk, het type, de opslagtechnologie, de werkelijke capaciteit, uitgedrukt in kWh, het vermogen, uitgedrukt in kW en de wijze van aansluiting zijn opgenomen;
3° ze is aangemeld bij de netbeheerder;
4° ze is aangesloten op een toegangspunt waarop een decentrale productie-installatie voor elektriciteit met een maximaal vermogen van 10 kW of in het geval van een installatie op basis van zonne-energie met een maximaal AC-vermogen van de omvormer(s) van 10 kW is aangesloten, en waarbij een digitale meter of een andere meter die de afname en injectie afzonderlijk kan meten is geplaatst;
5° ...
```

### flemish-energy-decree-2010 p-cea9718b9d51d70189c5fb6a (cited by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7)

```text
§ 4. De volledige aanvraag van de premie wordt uiterlijk negen maanden na de datum van de indienstname ingediend bij het VEKA aan de hand van een elektronisch aanvraagformulier dat ter beschikking wordt gesteld op de website van de Vlaamse Overheid. De datum van de indienstname is de datum van het AREI-keuringsverslag. Op het elektronisch aanvraagformulier worden in elk geval de EAN-code, het adres waarop de stationaire installatie voor elektrochemische opslag van elektriciteit is geïnstalleerd, de contactgegevens van de aanvrager en het rekeningnummer waarop de premie wordt uitbetaald vermeld.
Bij het elektronisch aanvraagformulier, vermeld in het eerste lid, worden minstens de volgende documenten gevoegd:
1° een kopie van de gedateerde factuur of van het leasecontract, eventueel aangevuld met andere documenten, waaruit het onderscheid blijkt tussen de kosten, vermeld in paragraaf 2, tweede en derde lid, enerzijds en eventuele andere kosten anderzijds;
2° een kopie van het elektrisch keuringsattest;
3° een verklaring op eer waarin de elektrotechnisch installateur verklaart over welke type batterij het gaat, de bruikbare capaciteit ervan, de investeringskost van de stationaire installatie voor elektrochemische opslag zoals vermeld in paragraaf 2, indien van toepassing de kostprijs van de hybride omvormer, en dat er een tweerichtingscommunicatie-interface aanwezig is.
Het VEKA behandelt de aanvragen in de volgorde waarin ze worden ingediend. De premies worden toegekend tot het budget voor het betreffende kalenderjaar in kwestie is opgebruikt.
Als op 1 maart premieaanvragen zijn aangemeld voor meer dan 25 percent van het in de begroting beschikbaar gestelde budget, of als op 1 mei premieaanvragen zijn aangemeld voor meer dan 50 percent van het in de begroting beschikbaar gestelde budget, of als op 1 augustus premieaanvragen zijn aangemeld voor meer dan 75 percent van het in de begroting beschikbaar gestelde budget, kan de minister op basis van een cijfermatig onderbouwde evaluatie besluiten het premiebedrag of het premieplafond voor toekomstige premieaanvragen gedurende het lopende jaar verlagen.
Voor toepassing van elk premiejaar of -periode bepaalt de datum van de indienstname, vermeld in het eerste lid, het premiebedrag en de premievoorwaarden die voor dat premiejaar of -periode van toepassing zijn.
Voor installaties die in dienst zijn genomen in 2021, bepaalt, in afwijking van het vijfde lid, de datum van de eerste volledige aanvraag, vermeld in het eerste lid, het premiebedrag en de premievoorwaarden die voor dat premiejaar of -periode van toepassing zijn.
In afwijking van het eerste lid kan voor stationaire installaties voor elektrochemische opslag van elektriciteit die in 2021 in gebruik werden genomen de volledige aanvraag van de premie, vermeld in het eerste lid, uiterlijk vijftien maanden na de datum van de indienstname worden ingediend bij het VEKA.
```

### flemish-energy-decree-2010 p-548792c22869b91fb5037903 (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-340f1787b5a6bce02506ad24 (cited by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010 p-e750025e269678049f07e8e4 (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f, lk-ffd6353d-e799-4525-a826-e03746455450)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f, lk-ffd6353d-e799-4525-a826-e03746455450)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-c3ff1747-3904-4137-9f02-09acd500b88f, lk-ffd6353d-e799-4525-a826-e03746455450)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f, lk-ffd6353d-e799-4525-a826-e03746455450)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-climate-amending-decree-2026-05-29 p-d4008760a7613849a8f92e98 (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f, lk-ffd6353d-e799-4525-a826-e03746455450)

```text
Art. 65. Artikel 36 van het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat treedt in werking op 1 september 2026.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-1ba85ef08a11d2f6708239f4 (cited by lk-c3ff1747-3904-4137-9f02-09acd500b88f, lk-ffd6353d-e799-4525-a826-e03746455450)

```text
Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f, lk-ffd6353d-e799-4525-a826-e03746455450)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-energy-decree-2010 p-db54228601a030646c1d5822 (cited by lk-ffd6353d-e799-4525-a826-e03746455450)

```text
§7. Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een premie als vermeld in deze onderafdeling, of een tegemoetkoming als vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht vóór 1 juli 2025, te berekenen, en waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling.
```

### flemish-energy-decree-2010 p-10eb82579f033fdb77ad00d2 (context by lk-ffd6353d-e799-4525-a826-e03746455450)

```text
§ 1. Met het oog op het verstrekken van leningen ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik en de woningkwaliteit, kan de minister met een energiehuis, dat optreedt als kredietgever, als erkenning een samenwerkingsovereenkomst sluiten.
Een energiehuis wordt door de gemeente voorgesteld, na overleg met het openbaar centrum voor maatschappelijk welzijn, wat wordt aangetoond met een kopie van het verslag van de gemeenteraad. Als de territoriale werking van een energiehuis zich situeert op het grondgebied van verschillende gemeenten, wordt het energiehuis voorgesteld door alle betrokken gemeenten, na overleg met de betrokken openbare centra voor maatschappelijk welzijn. Samenwerkingsovereenkomsten met nieuwe energiehuizen of wijzigingen in de territoriale werking van een energiehuis kunnen enkel in werking treden op 1 januari. Het bewijs van de beslissing van de gemeente tot wijziging van de territoriale werking wordt uiterlijk op 1 oktober van het kalenderjaar voorafgaand aan de inwerkingtreding van de wijziging aan het VEKA voorgelegd.
Het beoogde werkingsgebied van het energiehuis bestaat op het moment van de erkenning, vermeld in het eerste lid, uit een of meer gemeenten waar samen minimaal 35.000 private huishoudens wonen.
Een energiehuis beschikt over de nodige kennis en expertise, alsook over de erkenning van de bevoegde diensten om als kredietgever op te treden. Het bewijs van de expertise en van de erkenning van de bevoegde diensten wordt uiterlijk 1 juli van het kalenderjaar voorafgaand aan de inwerkingtreding van de samenwerkingsovereenkomst voorgelegd aan het VEKA.
Het energiehuis verliest van rechtswege zijn erkenning zodra de samenwerkingsovereenkomst, vermeld in het eerste lid, met inachtneming van de in de overeenkomst bepaalde voorwaarden is beëindigd.
Uiterlijk op 1 januari 2026 is de territoriale werking van een energiehuis in overeenstemming met de principes, vermeld in artikel 6 van het Regiodecreet van 3 februari 2023. Artikel 7 van het Regiodecreet van het voormelde decreet is van overeenkomstige toepassing, met dien verstande dat het bevoegde orgaan van een energiehuis de aanvraag tot afwijking indient.
```


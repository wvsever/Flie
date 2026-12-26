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
  "seconds": 16.7,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.5,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 }
]
```

## lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3

- inputSha256: `a05df441bb52d00612eb76f8bec33860798ffb8cc9f00133a394180a884b6f24`
- dependencyDigests: `{}`
- passages: fin-overtime-immovable-works-page/p-b36aaa47aea0a5d474855dda (cited), fin-overtime-immovable-works-page/p-9bc4512cc320f1ecef0b991e (context), fin-overtime-immovable-works-page/p-8fc56c2d4632a9cabd5da48f (context), fin-overtime-immovable-works-page/p-05f37d00ace24f299db3e7ed (cited), fin-overtime-immovable-works-page/p-655e2ee3d4fe417a3224b0ed (context), fin-overtime-immovable-works-page/p-6c6316fc57e1164af723150e (context), fin-overtime-immovable-works-page/p-fa9de019f89d3f1fb77d21ee (cited), fin-overtime-immovable-works-page/p-2d62a36f754d2aabe5ce5161 (context), fin-overtime-immovable-works-page/p-4f9183293d5896f9a4b57c65 (context), fin-overtime-immovable-works-page/p-b992be0994d592688fa8c107 (cited), fin-overtime-immovable-works-page/p-135c8b9f9b35237a7197fc1c (context), fin-overtime-immovable-works-page/p-5d6b3b3716d71cb1b0d4a142 (context), fin-overtime-immovable-works-page/p-dceaefc2d5de6a0ee74fc554 (cited), personal-income-tax-reform-act-2026-07-15/p-d8667bfabf2ab633b8052b27 (context), personal-income-tax-reform-act-2026-07-15/p-6e409bb31c9deec5af3084c8 (cited), personal-income-tax-reform-act-2026-07-15/p-37e6893031054149d376ced9 (cited), personal-income-tax-reform-act-2026-07-15/p-7a782c83d8bbe0f03aaf18e5 (context), income-tax-code-art-275-1-historical/p-b1ca695592cb0ae9d1e9a940 (context), income-tax-code-art-275-1-historical/p-0550529dd339d4094583f07d (cited), income-tax-code-art-275-1-historical/p-328394a86a3ae9478b4af5b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3","kind":"threshold","title":"Guidance (undated FOD Financien page on overtime for works in immovable property, written for the rule from 1 April 2014), for overtime performed before 1 January 2026 and outside the general temporary 180-hour ceiling: hours 131 to 180 qualified only for sites and periods where the employer used an electronic presence registration system (EARS) and the presence was registered","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fin-overtime-immovable-works-page","passageId":"p-b36aaa47aea0a5d474855dda","quote":"vanaf 1 april 2014 wordt uitgebreid tot 180 overuren"},{"id":"e2","sourceId":"fin-overtime-immovable-works-page","passageId":"p-05f37d00ace24f299db3e7ed","quote":"Indien de werkgever daarentegen slechts een EARS gebruikt voor sommige bouwplaatsen waarop hij actief is dan komen enkel de overuren die effectief op die specifieke bouwplaatsen worden gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging."},{"id":"e3","sourceId":"fin-overtime-immovable-works-page","passageId":"p-fa9de019f89d3f1fb77d21ee","quote":"moet de schuldenaar van de bedrijfsvoorheffing bovendien aantonen dat hij een EARS heeft gebruikt voor de bouwplaatsen waar en in de periode waarin de 50 overuren werden gepresteerd"},{"id":"e4","sourceId":"fin-overtime-immovable-works-page","passageId":"p-b992be0994d592688fa8c107","quote":"Individuele werkgevers kunnen op dergelijke bouwplaatsen toch vrijwillig gebruik maken van een EARS"},{"id":"e5","sourceId":"fin-overtime-immovable-works-page","passageId":"p-dceaefc2d5de6a0ee74fc554","quote":"indien deze werden gepresteerd in een periode voorafgaand aan het effectieve gebruik van een EARS"},{"sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"in het zesde lid worden de woorden \"eerste 130 uren\" vervangen door de woorden \"eerste 180 uren\"","id":"e6"},{"sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"het achtste lid, dat het zevende lid wordt, wordt vervangen als volgt:\n\"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:\n- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem","id":"e7"},{"sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-37e6893031054149d376ced9","quote":"Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.","id":"e8"},{"sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend.","id":"e9"},{"id":"e10","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021"},{"id":"e11","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht."}],"actor":{"text":"Withholding-tax debtors (employers) doing work on immovable property that claim, for overtime performed before 1 January 2026, the extra 50 overtime hours above the first 130 under the separate 180-hour ceiling for works in immovable property, in cases not covered by the general temporary 180-hour ceiling (see timing).","evidenceIds":["e1","e3","e9"]},"action":{"text":"Guidance on the separate ceiling for works in immovable property, for overtime performed before 1 January 2026 to which the general temporary 180-hour ceiling did not apply (see timing): only overtime worked on construction sites where the employer used an EARS, within a registered presence, counted towards hours 131 to 180; the employer had to show that it used an EARS for the sites where and the period in which those hours were worked.","evidenceIds":["e2","e3","e9","e10"]},"conditions":[{"text":"Under this separate ceiling: if the employer used an EARS on only some of its sites, only the hours worked on those sites within a registered presence counted towards hours 131 to 180.","evidenceIds":["e2"]},{"text":"Hours above 130 worked in a period before the employer effectively used an EARS for the sites concerned did not count under this separate ceiling.","evidenceIds":["e5"]},{"text":"An employer could use an EARS voluntarily on sites where it was not compulsory, and then qualified under this separate ceiling for the extra hours worked there within a registered presence.","evidenceIds":["e4"]}],"timing":[{"text":"The page describes the rule as extending the 130 hours to 180 for employers doing work on immovable property from 1 April 2014; it is undated and does not reflect the 2024 and 2026 changes to the ceilings.","evidenceIds":["e1"]},{"text":"For overtime performed from 1 January 2026 the condition no longer applies: the exemption covers the first 180 hours for every eligible employer without an EARS condition, and the use of an EARS matters only for the 280-hour ceiling for road and rail works (Act of 15 July 2026, arts. 48 and 49; see lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7).","evidenceIds":["e6","e7","e8"]},{"text":"Before that, a temporary paragraph of art. 275/1 WIB 92 also raised the ceiling to 180 hours in general, without an EARS condition, for remuneration paid or granted from 1 January 2019 to 31 December 2020 and from 1 January 2022 to 31 December 2025, and for remuneration paid or granted in 2021 in so far as the extra 50 hours were worked from 1 July 2021 to 31 December 2021 (hours worked from 1 January to 30 June 2021 then count for at most 130). Where that paragraph applied, hours 131 to 180 could qualify without an EARS (see lk-dce3d43b-2196-4423-9978-b7db8309f0fb); the page does not mention it.","evidenceIds":["e9","e10","e11"]}],"quantities":[{"text":"50 extra hours above the first 130 per worker per calendar year (overtime performed before 1 January 2026).","evidenceIds":["e3"]}],"limitations":["LR5 improvement 2026-12-10: split from the compound record lk-e927961f-d556-4427-b16d-c83243629466 (report to the King on the 180- and 280-hour overtime ceilings), which bundled rules from several instruments and periods and left out the statutory exclusion of laying underground pipes and cables. The original keeps its text, evidence and history.","The page is guidance (INSTRUCTION), not law; only the timing entries on the 2026 change and on the temporary paragraph rest on legislation. The page does not say which systems count as an EARS. Whether the administration still applies it to overtime under the 2024 text (the 2024 rule, lk-22fcf66f-7d6f-4b7c-9b3a-be728e04d9db) is not stated; for overtime performed from 1 January 2026 the separate immovable-works ceiling no longer exists because the general ceiling is itself 180 hours, so hours 131 to 180 are not lost (lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7). How overtime performed in 2025 but paid in 2026 is treated is not settled by the archived texts (same record).","LR7 improvement 2026-12-25: the proven end date (overtime performed from 1 January 2026) is recorded in legalValidity; the text of the rule does not change.","Research proposition, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of conditions or exceptions."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"Undated guidance; it describes the rule as applying from 1 April 2014, but the page itself carries no validity date."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e6","e7","e8"],"note":"Exclusive, by the day on which the overtime is performed. The Act of 15 July 2026, arts. 48 and 49, raises the general ceiling to 180 hours and replaces the paragraph on works in immovable property by one that keeps only the 280-hour ceiling for road and rail works, with effect for overtime performed from 1 January 2026. The page itself states no end. Overtime performed in 2025 but paid in 2026 is not settled by the texts read."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-e927961f-d556-4427-b16d-c83243629466","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Atomic successor: the guidance of the FOD Financien page on per-site counting, which the original recorded as a condition."}]}
```

## lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8

- inputSha256: `e0b63e005df0ec2c6c9f202d258242459497e786d823d442489ae641e0b998b8`
- dependencyDigests: `{}`
- passages: rsz-checkinatwork-faq-2025-10-15/p-b110ea43f6575c2a46fbc045 (context), rsz-checkinatwork-faq-2025-10-15/p-9373eed659b2de95b7ed0bdf (cited), rsz-checkinatwork-faq-2025-10-15/p-7ea66b0ef22f0889aa2ba239 (context), rsz-checkinatwork-faq-2025-10-15/p-704ad14f90013fc9041292c9 (cited), rsz-checkinatwork-faq-2025-10-15/p-4df8753d33f184739255ac32 (cited), rsz-checkinatwork-faq-2025-10-15/p-7c868be1bb51cd35745f94eb (context), rsz-checkinatwork-faq-2025-10-15/p-fbd557c43ffbcc5ca9bafe79 (context), rsz-checkinatwork-faq-2025-10-15/p-46534e39e9fd84e2639f95b4 (cited), rsz-checkinatwork-faq-2025-10-15/p-a5cca96412b7fbde97c15663 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8","kind":"obligation","title":"RSZ FAQ of 15 October 2025 (guidance, not law), only for cleaning or maintenance activities for third parties under a contract that needs a declaration of works: the enterprise that uses temporary, agency or seconded workers provides the registration means; those workers use the enterprise number of their agency","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-9373eed659b2de95b7ed0bdf","quote":"De onderneming die gebruik maakt van de tijdelijke werknemers, uitzendkrachten of ter beschikking"},{"id":"e2","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-9373eed659b2de95b7ed0bdf","quote":"ondernemingsnummer van het uitzendkantoor waarvoor ze werken."},{"id":"e3","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"Alleen schoonmaakactiviteiten in opdracht van derden vallen onder deze"},{"id":"e4","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"*Laatst bijgewerkt op 15/10/2025"},{"id":"e5","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-4df8753d33f184739255ac32","quote":"Kortom, als er een Aangifte van Werken nodig is of als de schoonmaakactiviteiten aan een bestaande\nAangifte van Werken worden toegevoegd, dan is de CIAO aanwezigheidsregistratie van toepassing\nop de onderhouds- en schoonmaakactiviteiten die onder hetzelfde contract vallen."},{"id":"e6","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-46534e39e9fd84e2639f95b4","quote":"het hoofdcontract waaronder de werken vallen de drempelwaarden voor werken\nin onroerende NIET overschrijdt. Er is geen Aangifte van Werken nodig."},{"id":"e7","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-4df8753d33f184739255ac32","quote":"werken in onroerende staat met een waarde van meer dan 30.000 euro zonder onderaannemer,\nmeer dan 5.000 euro met 1 onderaannemer en minder dan 5.000 euro met 2 of meer\nonderaannemers moeten worden aangegeven."},{"id":"e8","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-9373eed659b2de95b7ed0bdf","quote":"De onderneming die gebruikt\nmaakt van deze werknemers organiseert echter het gebruik van het registratiemiddel en volgt de\nregistraties op."},{"id":"e9","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"Vanaf 1 september 2024 is de registratie van het begin, het einde van de prestaties en de rustpauzes\nverplicht voor specifieke schoonmaakactiviteiten. Tot en met 30 april 2025 is er echter een\ngedoogperiode in voege. De maatregel treedt op 1 mei 2025 definitief in werking."}],"actor":{"text":"The enterprise that uses temporary, agency or seconded workers for cleaning or maintenance activities on behalf of third parties, and those workers.","evidenceIds":["e3","e1","e5"]},"action":{"text":"The enterprise provides the registration means, organises its use and follows up the registrations. The workers use the enterprise number of the agency they work for.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Only for cleaning activities carried out on behalf of third parties (FAQ last updated on 15 October 2025).","evidenceIds":["e4","e3"]},{"text":"Only if a declaration of works is needed, or if the cleaning is added to an existing declaration of works. The value of the main contract decides this. Below the thresholds, and without such a declaration, the FAQ says that this registration (CIaO) does not apply.","evidenceIds":["e5","e6"]}],"timing":[{"text":"According to the FAQ, registration is mandatory for specific cleaning activities since 1 September 2024; there was a tolerance period until 30 April 2025, and the measure took effect definitively on 1 May 2025.","evidenceIds":["e9"]}],"quantities":[{"text":"Thresholds for the declaration of works according to the FAQ: more than EUR 30,000 without a subcontractor, more than EUR 5,000 with one subcontractor, and also below EUR 5,000 with two or more subcontractors.","evidenceIds":["e7"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd, which joined rules with different periods. This record holds the FAQ on cleaning. The original keeps its text and history.","Not for construction works in general: for those see lk-cefdacd6-6e37-44fb-8454-a836e427b6ef and lk-bbdad786-9d3f-4e4e-b679-fee9ea750620. The registration regime for cleaning is in lk-32d255b2-eb78-4493-9f1a-b141ecd3166d (scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8). The change of 1 January 2027 for construction sites does not concern cleaning.","RSZ's FAQ is guidance (INSTRUCTION), not law.","LR7 improvement 2026-12-25: the condition that a declaration of works is needed, the thresholds and the dates of the FAQ are added.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"INSTRUCTION","relationships":[{"type":"SPLIT_FROM","target":"lk-b24fd1c2-fe42-4846-911a-4bcde991f0dd","evidenceIds":["e1","e2"],"note":"This record holds the FAQ on cleaning."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-10-15","evidenceIds":["e4","e1","e2"],"note":"Date of the last update that the FAQ itself shows, so the guidance stood in these words at the latest on that day. It is not the start of the legal duty: according to the FAQ registration is mandatory since 1 September 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated and later versions of the FAQ were not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6e516e57-7e44-4d32-a986-3221bf767623

- inputSha256: `c8c0d2527099697c899948227c663e90d8267bef814a5c217850f1fba04bf959`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-5e66257c3c50671a5a39ea76 (context), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (cited), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3016bfd2fa006a2eabd3c424 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-450c9af4a634cdc988605120 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-94e6a3a7c2f4cc3db956e103 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-0e8c2a379fa91ff41f199a3a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9c71cff23ff7ea37b50ee366 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ffd13984297c0ee266b3748e (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3a03fceab1e064b7456bbe8b (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f2816fb8b96d4590983c61b3 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ae9c7e6c4331f20c3e1b730c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-aa74449171bcb7b198ee4ed7 (context), flemish-vlarel-2010/p-15816095063903bab7f00bb9 (cited), flemish-vlarel-2010/p-61589741969e7d047a5f0253 (cited), flemish-vlarel-2010/p-b5a98072ab1244c4ff762767 (cited), flemish-vlarel-2010/p-73173c2c41d52c6a8d576ae2 (context), flemish-vlarel-2010/p-22bcfafe5ee0b32b7c9ec273 (context)

```json
{"schemaVersion":"1.2.0","kind":"deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"authorityType":"LEGISLATION","quantities":[{"text":"Two consecutive calendar years.","evidenceIds":["e1"]}],"id":"lk-6e516e57-7e44-4d32-a986-3221bf767623","title":"VLAREL art. 55, § 2/1 (for environmental coordinators applicable until 31 December 2026): the recognition of an environmental coordinator lapses by law after two consecutive calendar years without the total hours of continuing training; from 1 January 2027 § 2/1 no longer covers coordinators, whose recognition category is repealed","evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-40af349db8ce4902ccd16f5e","versionStart":"2027-01-01","quote":"§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-450c9af4a634cdc988605120","versionStart":"2027-01-01","quote":"1° in het eerste lid wordt de zinsnede “of een milieucoördinator als vermeld in artikel 6, 3°, a),” opgeheven;"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-450c9af4a634cdc988605120","versionStart":"2027-01-01","quote":"2° het derde en het vierde lid worden opgeheven."},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-237647af439dc8d14a0e1e3d","versionStart":"2026-11-03","quote":"Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027."},{"id":"e12","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-9c71cff23ff7ea37b50ee366","versionStart":"2027-01-01","quote":"1° punt 3° wordt opgeheven;"},{"id":"e13","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-f2816fb8b96d4590983c61b3","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e14","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-61589741969e7d047a5f0253","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"2° de graad van master of een daarmee gelijkgeschakelde graad bezitten;"},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-b5a98072ab1244c4ff762767","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"2° minstens de graad van bachelor of een daarmee gelijkgeschakelde graad bezitten;"},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-61589741969e7d047a5f0253","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"3° in het bezit zijn van een getuigschrift van aanvullende vorming voor milieucoördinatoren van het eerste niveau of van het overgangsniveau"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-15816095063903bab7f00bb9","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"ART. 18. (vanaf 2025-03-02 tot 2026-12-31)"}],"actor":{"text":"An environmental coordinator recognised under VLAREL art. 6, 3°, a).","evidenceIds":["e1","e6"]},"action":{"text":"Loses the recognition by law if the total number of hours of continuing training was not followed during two consecutive calendar years.","evidenceIds":["e1"]},"conditions":[{"text":"Before the recognition can be granted again, the person must follow the remaining hours of continuing training.","evidenceIds":["e2"]},{"text":"A coordinator recognised on an application filed before 1 January 2016 who seeks a new recognition after the lapse need not meet the degree condition of art. 18, § 1, 2° or § 2, 2°. Chapters 9 and 13 continue to apply.","evidenceIds":["e3","e15","e16"]},{"text":"A coordinator recognised on an application filed before 1 January 2000 who seeks a new recognition after the lapse need not meet the condition of art. 18, § 1, 3° or § 2, 3° (certificate of supplementary training). Chapters 9 and 13 continue to apply.","evidenceIds":["e4","e17"]}],"exceptions":[{"text":"The recognition does not lapse if the competent division decides, on evidence that the person submits, that force majeure prevented the person from following the training or taking the test. The division then sets a new period for the training or the test.","evidenceIds":["e5"]}],"timing":[{"text":"The quoted version applies from 1 January 2025 to 31 December 2026.","evidenceIds":["e7"]},{"text":"On 1 January 2027 the environmental coordinator is removed from § 2/1, the paragraphs on a new recognition are repealed, and the recognition category of art. 6, 3° itself is repealed.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"Under VLAREM II art. 4.1.9.2.2, §§ 2 and 3, a person recognised by the Flemish minister on an application filed before 1 January 2027 may, by derogation from the degree and experience conditions, be or stay appointed as environmental coordinator at the level and for the installations for which that was possible before, and for similar ones.","evidenceIds":["e13","e14"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","The archived art. 55 version from 1 January 2027 still shows, after § 2/2, two paragraphs on a new recognition of environmental coordinators with the same text as the repealed third and fourth paragraphs of § 2/1. Art. 59 of the decree of 1 October 2026 repeals only the paragraphs of § 2/1. As art. 6, 3° and art. 18 have no content from that date, the effect of the remaining text is UNKNOWN.","Whether a recognition that lapsed under § 2/1 before 1 January 2027 still counts for the derogation in VLAREM II art. 4.1.9.2.2 is not stated in the texts read.","The duty of certain operators to appoint an environmental coordinator does not end: see the records on art. 3.2.1 of the decree of 5 April 1995 (lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b) and VLAREM II art. 4.1.9.2.1 (lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a).","LR7 improvement 2026-12-24: split from lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, which joined environmental coordinators with experts for whom § 2/1 continues (see lk-11846edc-2e71-424b-937b-9bfd65e04f6f).","LR7 improvement 2026-12-25: a start date from the quoted Codex versions is recorded.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-02","evidenceIds":["e18","e7","e1"],"note":"Latest start among the parts: the conditions of art. 18 of VLAREL that a former coordinator need not meet are quoted from the version from 2 March 2025. The lapse itself stands in art. 55, § 2/1, in the version from 1 January 2025. Earlier versions of both articles are not archived and may have had the same wording."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8","e9","e11"],"note":"Exclusive end: art. 59 of the decree of 1 October 2026, in force on 1 January 2027 under its art. 75."},"repeal":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9","e11"],"note":"Repeal of the words on the environmental coordinator in § 2/1; the paragraph itself stays for the experts."},"transitional":[{"text":"A person recognised by the Flemish minister on an application filed before 1 January 2027 may be or stay appointed as environmental coordinator by derogation from the degree and experience conditions of VLAREM II art. 4.1.9.2.2, §§ 2 and 3.","evidenceIds":["e13","e14"]}],"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65","evidenceIds":["e1","e9"],"note":"Successor for environmental coordinators, for whom the rule ends on 31 December 2026."}]}
```

## lk-11846edc-2e71-424b-937b-9bfd65e04f6f

- inputSha256: `356341a200c879a54f949fefc3813d4a3a66705ff29df9afe6773bda9f2cfac4`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-5e66257c3c50671a5a39ea76 (context), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (cited), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-ee65ef8e6b5eb45aab9672b2 (context), flemish-vlarel-2010/p-eeeb36bf7260f9a9679f5e85 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (cited), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3016bfd2fa006a2eabd3c424 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-450c9af4a634cdc988605120 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-94e6a3a7c2f4cc3db956e103 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (context), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (cited), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (cited), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context)

```json
{"schemaVersion":"1.2.0","kind":"deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"authorityType":"LEGISLATION","quantities":[{"text":"Two consecutive calendar years.","evidenceIds":["e1","e2"]}],"id":"lk-11846edc-2e71-424b-937b-9bfd65e04f6f","title":"VLAREL art. 55, § 2/1: the recognition of a noise and vibration expert, EIA (MER) expert, safety-report (VR) expert or EIA (MER) coordinator lapses by law after two consecutive calendar years without the total hours of continuing training","evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-40af349db8ce4902ccd16f5e","versionStart":"2027-01-01","quote":"§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-40af349db8ce4902ccd16f5e","versionStart":"2027-01-01","quote":"In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-92c93f871f810ae9ca235d5a","versionStart":"2027-01-01","quote":"§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"c) milieudeskundige in de discipline geluid en trillingen"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;"},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-450c9af4a634cdc988605120","versionStart":"2027-01-01","quote":"1° in het eerste lid wordt de zinsnede “of een milieucoördinator als vermeld in artikel 6, 3°, a),” opgeheven;"},{"id":"e12","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-237647af439dc8d14a0e1e3d","versionStart":"2026-11-03","quote":"Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027."},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"ART. 6. (vanaf 2026-01-01 tot 2026-12-10)"},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"c) milieudeskundige in de discipline geluid en trillingen"},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid"},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-249bc6a48b44d16b96006a10","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;"},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-249bc6a48b44d16b96006a10","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;"}],"actor":{"text":"An expert recognised under art. 6, 1°, c) (noise and vibration), d) (environmental impact assessment, MER), e) (safety reports, VR) or g) (MER coordinator).","evidenceIds":["e1","e2","e7","e8","e9","e10"]},"action":{"text":"Loses the recognition by law if the total number of hours of continuing training was not followed during two consecutive calendar years.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Before the recognition can be granted again, the person must follow the remaining hours of continuing training.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The recognition does not lapse if the competent division decides, on evidence that the person submits, that force majeure prevented the person from following the training or taking the test. The division then sets a new period for the training or the test.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The rule for these experts is the same in the version from 1 January 2025 to 31 December 2026 and in the version from 1 January 2027. On that date only the environmental coordinator is removed from § 2/1.","evidenceIds":["e1","e2","e11","e12"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","The expert categories of art. 6 are quoted from the versions from 1 January 2026 and 11 December 2026; the quoted words are the same.","How many hours or points of training each expert needs is set by other articles (arts. 37 to 39/2 and annex 26) and is not stated here.","The lapse for airco-energy experts, technicians, refrigeration technicians and flood-certificate experts follows other paragraphs of art. 55 and is not covered. § 3/0 (a decision that none of the recognised persons can follow the training) names other categories and is not covered.","LR7 improvement 2026-12-24: split from lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, which joined these experts with the environmental coordinators; § 2/1 ends for the coordinators on 31 December 2026 (see lk-6e516e57-7e44-4d32-a986-3221bf767623).","LR7 improvement 2026-12-25: a start date from the quoted Codex versions is recorded.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e13","e14","e15","e16","e17","e1"],"note":"Latest start among the parts: the categories of experts are quoted from art. 6 of VLAREL, whose oldest archived version starts on 1 January 2026. The lapse itself stands in art. 55, § 2/1, in the version from 1 January 2025. Earlier versions of both articles are not archived and may have had the same wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"The art. 55 version from 1 January 2027 keeps the rule for these experts and shows no end date."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65","evidenceIds":["e1","e2"],"note":"Successor for the experts, for whom the rule continues after 31 December 2026."}]}
```

## lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8

- inputSha256: `b72f8634feb2e00eb984ac183f30494c4ea64e1da6269f2aaaa201ccbbbef945`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-3e94edd49a4a8fa500f0f6fc (context), flemish-vlarel-2010/p-bb6610a94e53cb2832426130 (cited), flemish-vlarel-2010/p-c76831eca22b2d101bb75219 (context), flemish-vlarel-2010/p-112460de9129c6bb3c5fad0f (context), flemish-vlarel-2010/p-de2d4314ea4e844ae97d4496 (cited), flemish-vlarel-2010/p-a4039eafd2c4dd2bc7214ccc (context), flemish-vlarel-2010/p-12ac68192c4242feb91982df (cited), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (cited), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (context), flemish-vlarel-2010/p-32af783b4909785f1322ab00 (context), flemish-vlarel-2010/p-2bdcd3c7fe1ec29387601495 (cited), flemish-vlarel-2010/p-dd21ee0031dfe004fad89eaa (cited), flemish-vlarel-2010/p-70776ac28a89af87a215d368 (context), flemish-vlarel-2010/p-10feb13475555b3adcffdb45 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-c4e60d4d7f0c78b10430648c (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-0e8c2a379fa91ff41f199a3a (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9c71cff23ff7ea37b50ee366 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ffd13984297c0ee266b3748e (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (context), flemish-vlarel-2010/p-eeeb36bf7260f9a9679f5e85 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (cited), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (context), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (cited), flemish-vlarel-2010/p-adf5222c998169ea3903e6c8 (cited), flemish-vlarel-2010/p-0783415fc995ea87fa41d188 (context), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (cited), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (context), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (cited), flemish-vlarel-2010/p-14aee1e494f1d917ca142080 (cited), flemish-vlarel-2010/p-e9fe6adf8511efc897f52738 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8","kind":"reference","title":"VLAREL art. 56, § 1, art. 31, § 6, and art. 4, § 1, 43° (public lists of recognised persons): the competent division publishes on its website the recognition conditions, the requirements for filing an application, the procedure and the lists of recognised persons, but data of a recognised person can be left unpublished at the holder's request; titles found equivalent to a recognition are published in a list of equivalent titles; the competent division is, among others, the departmental recognitions division for noise and vibration experts and water and air laboratories, OVAM's waste and materials division for waste-material laboratories, and OVAM's soil management division for soil-remediation laboratories and soil remediation experts","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-bb6610a94e53cb2832426130","versionStart":"2013-05-03","quote":"De bevoegde afdeling publiceert op haar website de voorwaarden, de modaliteiten die moeten zijn vervuld bij de indiening van de erkenningsaanvraag, de procedure en de lijsten van de erkende personen."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-bb6610a94e53cb2832426130","versionStart":"2013-05-03","quote":"Op vraag van de erkenninghouder kunnen gegevens van de erkende persoon niet gepubliceerd worden op de website van de bevoegde afdeling."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-de2d4314ea4e844ae97d4496","versionStart":"2019-10-01","quote":"De titel die gelijkwaardig wordt bevonden aan een erkenning als vermeld in artikel 6, wordt opgenomen in de lijst van gelijkwaardige titels die wordt gepubliceerd op de website van de bevoegde afdeling."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-12ac68192c4242feb91982df","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-12ac68192c4242feb91982df","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-dd21ee0031dfe004fad89eaa","versionStart":"2027-01-01","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-dd21ee0031dfe004fad89eaa","versionStart":"2027-01-01","quote":"d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-dd21ee0031dfe004fad89eaa","versionStart":"2027-01-01","quote":"e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-2bdcd3c7fe1ec29387601495","versionStart":"2027-01-01","quote":"30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;\n31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;"},{"id":"e13","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-0e8c2a379fa91ff41f199a3a","versionStart":"2027-01-01","quote":"wordt de zinsnede “2°, d), 3°, 4°, a) en e)” vervangen door de zinsnede “2°, d), 4°, a) en e)”."},{"id":"e14","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-9c71cff23ff7ea37b50ee366","versionStart":"2027-01-01","quote":"1° punt 3° wordt opgeheven;"},{"id":"e15","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-237647af439dc8d14a0e1e3d","versionStart":"2026-11-03","quote":"Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027."},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM"},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-6c68374504d9888f251e54f2","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) laboratorium in de discipline water"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-6c68374504d9888f251e54f2","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"b) laboratorium in de discipline lucht"},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"e) laboratorium in de discipline afvalstoffen en andere materialen"},{"id":"e20","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"f) laboratorium in de discipline bodem, deeldomein bodemsanering"},{"id":"e21","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :"},{"id":"e22","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"ART. 6. (vanaf 2026-01-01 tot 2026-12-10)"},{"id":"e23","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM"},{"id":"e24","sourceId":"flemish-vlarel-2010","passageId":"p-418a79f396dce43d026840f9","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) laboratorium in de discipline water"},{"id":"e25","sourceId":"flemish-vlarel-2010","passageId":"p-418a79f396dce43d026840f9","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"b) laboratorium in de discipline lucht"},{"id":"e26","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"e) laboratorium in de discipline afvalstoffen en andere materialen"},{"id":"e27","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"f) laboratorium in de discipline bodem, deeldomein bodemsanering"},{"id":"e28","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :"}],"actor":{"text":"The competent division for each recognition category (VLAREL art. 4, § 1, 43°): among others the departmental division competent for recognitions (noise and vibration experts, water and air laboratories), OVAM's waste and materials division (laboratories for waste and other materials) and OVAM's soil management division (soil-remediation laboratories and soil remediation experts).","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e12","e16","e17","e18","e19","e20","e21"]},"action":{"text":"Publishes on its website the recognition conditions, the requirements for filing an application, the procedure and the lists of recognised persons, and the list of titles found equivalent to a recognition.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"At the request of the holder of the recognition, data of the recognised person can be left unpublished on the website.","evidenceIds":["e2"]}],"timing":[{"text":"The allocation of the categories named here is the same in the art. 4 version until 31 December 2026 and in the version from 1 January 2027.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e12"]},{"text":"From 1 January 2027 art. 6, 3° (environmental coordinators and environmental verifiers) is repealed and art. 4, § 1, 43°, a) no longer names it, so VLAREL no longer has a competent division for that category.","evidenceIds":["e4","e9","e13","e14","e15"]}],"limitations":["Because a holder may opt out of publication, a name missing from the public list does not prove that a laboratory or expert is not recognised, and a listed name does not show which packages, disciplines or subdomains the recognition covers or that it is not suspended. A check of the list by the company is a manual step, not a validation by Flie. The website addresses were not recorded and not visited.","Art. 56, § 2 (general information on request), art. 56/1 (personal data processing for identification, supervision, fees and the published lists) and the list of registered samplers (art. 58/3, § 2, agricultural soil sampling) were read but not restated.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","The categories are quoted from the art. 6 versions from 1 January 2026 and from 11 to 31 December 2026, with the same words; they are still in the version from 1 January 2027. The other divisions and bodies named in art. 4, § 1, 43° (Flemish Energy and Climate Agency, Mestbank, VMM) were read and are not restated.","Whether the published lists keep showing former environmental coordinator recognitions after 31 December 2026 is not stated in the texts read.","LR7 improvement 2026-12-24: the art. 4 wording from 1 January 2027 is added as evidence, the art. 6 categories are quoted, the opt-out is worded as in the text ('kunnen ... niet gepubliceerd worden': data can be left unpublished), and the removal of the environmental coordinator category from 1 January 2027 is stated. The rule itself does not change.","LR7 improvement 2026-12-25: a start date from the quoted Codex versions is recorded.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e22","e23","e24","e25","e26","e27","e28","e1","e3","e4"],"note":"Latest start among the parts: the recognition categories are quoted from art. 6 of VLAREL, whose oldest archived version starts on 1 January 2026. The publication duty is older: art. 56 is in the version from 3 May 2013, art. 31 in the version from 1 October 2019 and the allocation of art. 4 in the version from 2 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"Arts. 56 and 31 have no later version in the archived text, and the art. 4 version from 1 January 2027 keeps the quoted allocation."},"verifiedOn":"2026-12-25"}}
```

## lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e

- inputSha256: `fcd23e9dfc4c2ad4b8adf7719de5ad2ef17d54079ced5948f0e0a3ece4f3aa6b`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (cited), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-eeeb36bf7260f9a9679f5e85 (context), flemish-vlarel-2010/p-44cb3ed30a162be9018d15e8 (context), flemish-vlarel-2010/p-7854467f0543ccb3765985b2 (cited), flemish-vlarel-2010/p-46b3e575b85bf330373e3693 (context), flemish-vlarel-2010/p-43463ff6f165fdd432007663 (context), flemish-vlarel-2010/p-32af783b4909785f1322ab00 (cited), flemish-vlarel-2010/p-12ac68192c4242feb91982df (context), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (cited), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (cited), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-880b45f9edff0c1fba40ae8a (context), flemish-vlarel-2010/p-10feb13475555b3adcffdb45 (cited), flemish-vlarel-2010/p-2bdcd3c7fe1ec29387601495 (context), flemish-vlarel-2010/p-dd21ee0031dfe004fad89eaa (cited), flemish-vlarel-2010/p-70776ac28a89af87a215d368 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-d9bec3a37834d84cdc3003e3 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-69aadf019756ac9b460fd406 (cited), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (context), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (cited), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-106972f6665d7c325021f19f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-e4b98a74258fdbd527757179 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e0a0c67c4c5a4da5de35f8ea (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e3dc7606d4a56c4e966936e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e","kind":"definition","title":"VLAREL art. 6, 2°, a) to d) (same wording in the versions from 1 January 2026, 11 December 2026 and 1 January 2027): the technician recognitions for heating are the liquid-fuel technician and the gaseous-fuel technician of art. 2 of the decree on the maintenance and inspection of central heating appliances, and the fuel-oil tank technician (stookolietechnicus) of VLAREM II art. 6.5.6.3; point c) has no content, and art. 6 has no solid-fuel or heating-audit technician category","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"2° technici :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"c) ...;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"ART. 6. (vanaf 2026-12-11 tot 2026-12-31)"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-7854467f0543ccb3765985b2","versionStart":"2024-07-01","quote":"ART. 16. (vanaf 2024-07-01)\n..."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-32af783b4909785f1322ab00","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"5° besluit inzake het onderhoud en nazicht van centrale stooktoestellen : het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van stooktoestellen voor verwarming van gebouwen of voor de aanmaak van warm verbruikswater;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-90dca65d0595dbe20a64e255","versionStart":"2027-01-01","quote":"2° technici :\na) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;\nb) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;\nc) ...;\nd) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-10feb13475555b3adcffdb45","versionStart":"2027-01-01","quote":"5° besluit inzake het onderhoud en nazicht van centrale stooktoestellen : het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van stooktoestellen voor verwarming van gebouwen of voor de aanmaak van warm verbruikswater;"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-dd21ee0031dfe004fad89eaa","versionStart":"2027-01-01","quote":"b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;"},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-dd21ee0031dfe004fad89eaa","versionStart":"2027-01-01","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e15","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-b0690b4b4186fac732ddacc4","versionStart":"2026-12-11","quote":"26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;"},{"id":"e16","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-b0690b4b4186fac732ddacc4","versionStart":"2026-12-11","quote":"28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;"},{"id":"e17","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"38° geschoolde vakman : persoon die vakbekwaam is in het onderhouden van een centraal stooktoestel, gevoed met vaste brandstof;"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-249bc6a48b44d16b96006a10","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"2° technici :\na) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;\nb) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;\nc) ...;\nd) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e19","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e4b98a74258fdbd527757179","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;"},{"id":"e20","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e4b98a74258fdbd527757179","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;"},{"id":"e21","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e0a0c67c4c5a4da5de35f8ea","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"38° geschoolde vakman : persoon die vakbekwaam is in het onderhouden van een centraal stooktoestel, gevoed met vaste brandstof;"}],"actor":{"text":"Persons recognised as technicians under VLAREL art. 6, 2°.","evidenceIds":["e1"]},"action":{"text":"Recognition categories for heating work: technician for liquid fuel (art. 6, 2°, a)) and technician for gaseous fuel (art. 6, 2°, b)), whom art. 2 of the decree of 8 December 2006 describes as recognised for the combustion check and maintenance of central heating appliances fired with that fuel, and the fuel-oil tank technician (art. 6, 2°, d)), defined by reference to VLAREM II art. 6.5.6.3.","evidenceIds":["e2","e3","e5","e8","e11","e12","e15","e16"]},"conditions":[{"text":"Competent authority: the Flemish Energy and Climate Agency (VEKA) for liquid-fuel and gaseous-fuel technicians; the department division competent for recognitions for the fuel-oil tank technician.","evidenceIds":["e9","e10","e13","e14"]}],"exceptions":[{"text":"Art. 6, 2°, c) and art. 16 show only '...' (no content). Art. 6 names no technician for solid fuel or for a heating audit. For appliances fired with solid fuel, the decree of 8 December 2006 defines a skilled professional (geschoolde vakman) without mentioning a recognition.","evidenceIds":["e4","e7","e11","e17"]}],"timing":[{"text":"Points a) to d) have the same wording in the art. 6 versions from 1 January to 10 December 2026, from 11 to 31 December 2026 and from 1 January 2027. Art. 16 has no content from 1 July 2024.","evidenceIds":["e6","e7","e11","e18","e2","e3","e4","e5"]},{"text":"The definitions of art. 2 of the heating decree quoted here have the same wording in its versions from 1 July 2024 to 10 December 2026 and from 11 December 2026.","evidenceIds":["e15","e16","e17","e19","e20","e21"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","What art. 6, 2°, c) and art. 16 covered before they lost their content is not shown in the archived text. The amendment of the heating decree by VLAREL art. 79 (version from 1 January 2011) defined a recognised technician for the heating audit; the current art. 2 of the heating decree has no content at the points 30° and 31° where that definition stood.","When a recognised technician is needed for inspection before first use and for maintenance is set by the decree of 8 December 2006; only its art. 2 was read for this record.","Art. 6, 2°, e) to i) lists other technicians (refrigeration, fire protection, switchgear, solvents, vehicle air conditioning). They are not heating technicians and are not restated.","LR7 improvement 2026-12-24: evidence now cites the art. 6 version from 11 December 2026 and the versions of arts. 4 and 6 from 1 January 2027; the definitions of art. 2 of the heating decree are read and quoted; 'repealed' is replaced by 'has no content', because the archived text shows only '...'.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e18","e8","e9","e10","e7","e19","e20","e21"],"note":"Start of the oldest archived version of VLAREL art. 6, the latest start among the parts stated. Art. 4 is archived from 2 March 2025, and art. 16 and art. 2 of the heating decree from 1 July 2024. The categories probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The versions from 1 January 2027 of VLAREL arts. 4 and 6 repeat the quoted points and show no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ee1a482c-c1b6-4391-9932-d61462887b58

- inputSha256: `d5766ac2fce2dce37236bb1cc83c272132892f2de59bbf4be5dd5cbda117f34a`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-e037c76115c398a01b18c8e1 (context), flemish-vlarel-2010/p-21e809de639142ac5015ab75 (cited), flemish-vlarel-2010/p-9d664c85229c7e0f3cec31bc (context), flemish-vlarel-2010/p-45e8a7f3f8ff9be486288012 (context), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (cited), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (cited), flemish-vlarel-2010/p-12ac68192c4242feb91982df (context), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (cited), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (context), flemish-vlarel-2010/p-91228dfe74eae1f76ecdf5db (context), flemish-vlarel-2010/p-1c57a4c977ef2c4e79620047 (cited), flemish-vlarel-2010/p-51b97d46d0a78c39a0e3e32e (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (cited), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-5a6c960a6f4e6edeb1109b85 (context), flemish-vlarel-2010/p-e4bd613e027208511758215f (cited), flemish-vlarel-2010/p-4e9e00198ad5a2a7f8c7170b (cited), flemish-vlarel-2010/p-2bdcd3c7fe1ec29387601495 (context), flemish-vlarel-2010/p-dd21ee0031dfe004fad89eaa (cited), flemish-vlarel-2010/p-70776ac28a89af87a215d368 (context), flemish-vlarel-2010/p-3055dffbba9b9d5451d8814c (cited), flemish-vlarel-2010/p-f3fa961199e40ec881d162ff (cited), flemish-vlarel-2010/p-43c656f01510132aba3e3a4d (context), flemish-vlarel-2010/p-55aeb75fec277ebf43872f2b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a91363141e678620db90fb57 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-490876bbb803797d1105ec47 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-f42e30ce60c7f9c4057807f8 (context), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (context), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (cited), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee1a482c-c1b6-4391-9932-d61462887b58","kind":"obligation","title":"VLAREL arts. 6, 2°, d), 17 and 32, § 2, 4° (same wording for these points before and after 1 January 2027): the fuel-oil tank technician (stookolietechnicus), the technician of VLAREM II art. 6.5.6.3, is recognised by right as a natural person holding a certificate of competence for the inspection and maintenance of fuel-oil tanks issued by a recognised training centre after the training and a passed examination, with a passed refresher course if more than five years have gone by since that examination was passed; the recognition starts when its use is reported to the competent division, the department division for recognitions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-21e809de639142ac5015ab75","versionStart":"2022-11-26","quote":"1° een natuurlijke persoon zijn;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-21e809de639142ac5015ab75","versionStart":"2022-11-26","quote":"2° in het bezit zijn van een certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, e), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/3, § 1."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-21e809de639142ac5015ab75","versionStart":"2022-11-26","quote":"Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-dc930ebbf9c2aa058e2e4f90","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-1c57a4c977ef2c4e79620047","versionStart":"2024-07-01","quote":"§3. de bevoegde afdeling kan een stookolietank die door een erkende stookolietechnicus gecontroleerd, onderhouden of buiten gebruik gesteld is als vermeld in afdeling 5.17.2, 5.17.3, 6.5.4 en 6.5.5 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-90dca65d0595dbe20a64e255","versionStart":"2027-01-01","quote":"d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-e4bd613e027208511758215f","versionStart":"2027-01-01","quote":"4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-dd21ee0031dfe004fad89eaa","versionStart":"2027-01-01","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-4e9e00198ad5a2a7f8c7170b","versionStart":"2027-01-01","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-3055dffbba9b9d5451d8814c","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-f3fa961199e40ec881d162ff","versionStart":"2027-01-01","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-490876bbb803797d1105ec47","versionStart":"2013-05-03","quote":"De erkende stookolietechnicus is een natuurlijke persoon, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-490876bbb803797d1105ec47","versionStart":"2013-05-03","quote":"Alleen de technici die krachtens de bepalingen van dit reglement zijn erkend, mogen de benaming « stookolietechnicus, in het bezit van het certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks » voeren en de taken uitvoeren die door dit reglement aan hen worden toegewezen."},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-249bc6a48b44d16b96006a10","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"}],"actor":{"text":"A person who wants to act as recognised fuel-oil tank technician (stookolietechnicus) under VLAREM II art. 6.5.6.3.","evidenceIds":["e1","e8","e15"]},"action":{"text":"Be a natural person with a certificate of competence for the inspection and maintenance of fuel-oil tanks, issued by a training centre recognised under art. 6, 4°, e) after the training was followed and the examination passed; the person is then recognised by right as stookolietechnicus. Only recognised technicians may use that name and carry out the tasks that VLAREM II assigns to them.","evidenceIds":["e2","e3","e5","e9","e16"]},"conditions":[{"text":"If the certificate is older than five years counted from the date on which the examination was passed, the person must also prove that a refresher course was followed and its examination passed.","evidenceIds":["e4"]},{"text":"The recognition starts on the date on which its use is reported to the competent division and the identification data of annex 19 are delivered to it.","evidenceIds":["e11","e12"]},{"text":"The competent division for this recognition is the department division competent for recognitions.","evidenceIds":["e6","e10"]},{"text":"A fuel-oil tank inspected, maintained or taken out of use by such a technician under VLAREM II sections 5.17.2, 5.17.3, 6.5.4 and 6.5.5 can at any time be subjected by the competent division to a check by an inspection body designated by that division.","evidenceIds":["e7"]}],"exceptions":[{"text":"Recognition by right does not apply to persons who do not meet the general recognition conditions of art. 8.","evidenceIds":["e13","e14"]}],"timing":[{"text":"The quoted points of arts. 4, 6 and 32 have the same wording in the versions until 31 December 2026 and from 1 January 2027 (only the list of categories in art. 4, § 1, 43°, a) loses the reference to art. 6, 3°).","evidenceIds":["e1","e5","e6","e8","e9","e10","e17"]}],"limitations":["For Flie, a recognition number, certificate category or certificate date can only be stored as the company's own unvalidated data; Flie cannot confirm a recognition with the competent authority and must not present it as verified.","Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","Which fuel-oil tanks must be checked by a recognised fuel-oil tank technician, and which by an environmental expert in the discipline of containers for gases or dangerous substances (art. 6, 1°, a)), is set by VLAREM II chapters 5.17 and 6.5. Only art. 6.5.6.3 was read for this record.","Art. 32, § 1 also gives recognition by right to holders of a title found equivalent under art. 31; that route is not restated. The general recognition conditions of art. 8 (no relevant environmental conviction in the last three years, no withdrawn recognition for the same subject in the last two years) are not restated in full.","LR7 improvement 2026-12-24: evidence now cites the art. 6 version from 11 December 2026 and the versions from 1 January 2027. The refresher condition is corrected (five years counted from the date the examination was passed), and the examination, the start of the recognition, the general conditions and VLAREM II art. 6.5.6.3 are added.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e17","e2","e3","e4","e5","e6","e7","e11","e13","e15"],"note":"Start of the oldest archived version of VLAREL art. 6, the latest start among the parts stated. Arts. 4 and 32 are archived from 2 March 2025, the control rule from 1 July 2024, art. 17 from 26 November 2022 and VLAREM II art. 6.5.6.3 from 3 May 2013. The rule probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"Art. 17 has no later version in the archive, and the versions of arts. 4, 6 and 32 from 1 January 2027 keep the quoted points; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fin-overtime-immovable-works-page p-b36aaa47aea0a5d474855dda (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Overwerk - werken in onroerende staat
Het relanceplan 2013 van de Regering voorziet verschillende maatregelen ten voordele van de werkgevers die werken in onroerende staat uitvoeren.
Zo ook onder meer een gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk waarbij de bestaande maatregel die geldt voor de eerste 130 overuren, voor de werkgevers die werken in onroerende staat uitvoeren vanaf 1 april 2014 wordt uitgebreid tot 180 overuren.
```

### fin-overtime-immovable-works-page p-9bc4512cc320f1ecef0b991e (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing – werkgevers die werken in onroerende staat uitvoeren
```

### fin-overtime-immovable-works-page p-8fc56c2d4632a9cabd5da48f (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Welke overuren komen in aanmerking voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing (Algemene maatregel – eerste 130 overuren)?
Het betreft overuren waarop een wettelijke overwerktoeslag van 20%, 50% of 100% van toepassing is. Deze overuren moeten effectief worden gepresteerd door de werknemers waarvoor de vrijstelling wordt ingeroepen.
Overuren die niet werden uitbetaald, maar die werden omgezet in inhaalrust komen eveneens in aanmerking voor de bepaling van de berekeningsgrondslag voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing.
Indien de werkgever geen EARS heeft gebruikt voor de bouwplaatsen waar de overuren worden gepresteerd waarvoor een vrijstelling van doorstorting van bedrijfsvoorheffing wordt gevraagd, komen enkel de eerste 130 overuren, die per werknemer in één jaar worden gepresteerd in aanmerking voor de berekening van de vrijstelling van doorstorting van bedrijfsvoorheffing.
```

### fin-overtime-immovable-works-page p-05f37d00ace24f299db3e7ed (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Welke overuren komen in aanmerking voor de verhoging van 130 tot 180 overuren inzake de gedeeltelijk vrijstelling van doorstorting van bedrijfsvoorheffing?
Indien de werkgever aantoont dat hij een EARS gebruikt voor al de bouwplaatsen waarop hij actief is dan komen al de overuren die op die bouwplaatsen zijn gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging.
Indien de werkgever daarentegen slechts een EARS gebruikt voor sommige bouwplaatsen waarop hij actief is dan komen enkel de overuren die effectief op die specifieke bouwplaatsen worden gepresteerd in het kader van een geregistreerde aanwezigheid in aanmerking voor de verhoging.
De overuren moeten gepresteerd worden op een bouwplaats waar werken in onroerende staat worden verricht. Overuren gepresteerd op de hoofdzetel van een werkgever of op een andere administratieve locatie waar geen werken in onroerende staat worden verricht, zijn uitgesloten.
```

### fin-overtime-immovable-works-page p-655e2ee3d4fe417a3224b0ed (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Hoe wordt de berekeningsgrondslag voor de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing vastgesteld?
Die berekeningsgrondslag bestaat uit de bezoldigingen met betrekking tot de werkelijk gepresteerde overuren die recht geven op een wettelijke overwerktoeslag van 20, 50 of 100%, ongeacht of deze effectief werden uitbetaald, dan wel omgezet in inhaalrust.
Het betreft bruto bezoldigingen, dus voor de inhouding van de sociale bijdragen.
```

### fin-overtime-immovable-works-page p-6c6316fc57e1164af723150e (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Hoe moet deze gedeeltelijke vrijstelling van doorstorting worden verwerkt in de aangifte bedrijfsvoorheffing?
Er moeten twee aangiftes BV worden opgesteld:
1steaangifte In de eerste aangifte die betrekking heeft op alle werknemers komt in de rubriek "Belastbare inkomsten" het bruto belastbaar inkomen en in de rubriek “Verschuldigde BV”, de aanvankelijk verschuldigde BV.
2de aangifte De tweede aangifte heeft betrekking op de werknemers waarvoor vrijstelling gevraagd wordt. In de rubriek "belastbare inkomsten" komt de berekeningsgrondslag die heeft gediend voor de berekening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode.
In de rubriek "verschuldigde BV" komt een negatief bedrag, gelijk aan 32,19 of 41,25% van het bruto bedrag van de bezoldigingen, dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
Naargelang de situatie varieert de te gebruiken code in de rubriek “aard inkomen”.
Voor de vrijstelling m.b.t. tot de eerste 130 overuren, komt in deze rubriek de code 45 (overwerktoeslag 20%) of de code 44 (overwerktoeslag 50% of 100%). Het bedrag in de rubriek "belastbare inkomsten" moet worden beperkt tot de bezoldigingen m.b.t. de eerste 130 overuren.
Voor de vrijstelling m.b.t. de bijkomende 50 overuren, komt in deze rubriek, de code 52 (overwerktoeslag 20%) of de code 51 (overwerktoeslag 50% of 100%). In dit geval zal de rubriek “belastbare inkomsten” worden beperkt tot maximaal 50 bijkomende overuren.
Wanneer de werkgever voldoet aan de gestelde voorwaarden voor de toepassing van de verhoging van 130 uur naar 180 uur in dezelfde aangifteperiode waarin het contingent van de eerste 130 uren wordt opgebruikt, zullen er dus drie aangiftes in de bedrijfsvoorheffing worden ingediend voor die periode. De tweede aangifte zal dan de code 45 of 44 dragen naargelang de overwerktoeslag 20, dan wel 50 of 100% bedraagt en betrekking hebben op de eerste 130 overuren, terwijl de derde aangifte de code 52 of 51 zal dragen naargelang de overwerktoeslag 20, dan wel 50 of 100% bedraagt en betrekking hebben op de uren bovenop de eerste 130 met een maximum van 50.
Vanaf de daaropvolgende aangifteperiode zal de tweede aangifte enkel de codes 52 of 51 bevatten tot het contingent van de 50 bijkomende overuren is opgebruikt.
```

### fin-overtime-immovable-works-page p-fa9de019f89d3f1fb77d21ee (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Welke bewijzen moet de schuldenaar van de bedrijfsvoorheffing voorleggen om toepassing te mogen maken van de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk?
De schuldenaar van de bedrijfsvoorheffing moet een nominatieve lijst ter beschikking van de administratie houden met daarin, voor elke werknemer, de volledige identiteit, het aantal uren overwerk, de berekeningsgrondslag van de overwerktoeslag en de periode van het jaar gedurende dewelke die werknemer overwerk heeft gepresteerd.
Wat de 50 overuren betreft bovenop de eerste 130 gepresteerde overuren per werknemer per kalenderjaar, moet de schuldenaar van de bedrijfsvoorheffing bovendien aantonen dat hij een EARS heeft gebruikt voor de bouwplaatsen waar en in de periode waarin de 50 overuren werden gepresteerd in het kader van een geregistreerde aanwezigheid.
```

### fin-overtime-immovable-works-page p-2d62a36f754d2aabe5ce5161 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Kan de schuldenaar van de bedrijfsvoorheffing nog gebruik maken van de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing nadat hij reeds de totaliteit van de bedrijfsvoorheffing heeft doorgestort?
Wanneer de schuldenaar van de bedrijfsvoorheffing de volledige bedrijfsvoorheffing reeds heeft gestort terwijl hij in de voorwaarde verkeerde om aanspraak te maken op een gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing, kan hij tot 31 augustus van het jaar volgend op het inkomstenjaar deze situatie nog steeds rechtzetten via het indienen van een tweede (negatieve) aangifte bedrijfsvoorheffing.
Vanaf 1 september van het jaar volgend op het inkomstenjaar is een regularisatie enkel mogelijk via een bezwaarschrift in te dienen bij de bevoegde directeur der belastingen en wel binnen de 3 jaar te rekenen vanaf 1 januari van het jaar vanaf wanneer de bedrijfsvoorheffing verschuldigd is.
```

### fin-overtime-immovable-works-page p-4f9183293d5896f9a4b57c65 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Op welke manier moeten de overuren toegerekend worden ingeval een werknemer gedurende het jaar op verschillende bouwplaatsen werkt waarvan voor sommige wel en voor andere geen gebruik wordt gemaakt van een EARS?
Voor de eerste 130 overuren moet steeds worden gebruik gemaakt van de codes 44 of 45, ongeacht of een werknemer deze overuren presteert op bouwplaatsen waarvoor al dan niet gebruik wordt gemaakt van een EARS.
Het is pas nadat deze eerste 130 uren zijn ‘opgebruikt’, dat bijkomend 50 overuren in aanmerking mogen worden genomen vooropgesteld dat die gepresteerd worden op bouwplaatsen waarvoor een EARS gebruikt wordt en in het kader van een geregistreerde aanwezigheid.
Het is dus belangrijk om te noteren dat er geen sprake is van twee contingenten van overuren, die door elkaar kunnen worden gebruikt naargelang de voorwaarden inzake het gebruik van een EARS al dan niet vervuld zijn.
Voorbeeld 1 Een werknemer presteert in de maanden januari en februari telkens 40 overuren op een bouwplaats waarvoor een EARS wordt gebruikt en waar zijn aanwezigheid is geregistreerd (verder "met EARS"). In de maand maart presteert hij 30 overuren en in april 20 overuren telkens op bouwplaatsen zonder EARS. In mei presteert hij 20 overuren op een bouwplaats met EARS. In juni presteert hij 30 uur op een bouwplaats zonder EARS en 10 uur op een bouwplaats met EARS. In september presteert hij 30 overuren op een bouwplaats met EARS.
De overuren van de maanden januari (40), februari (40), maart (30) en april (20) zullen in een code 44 of 45 moeten worden vermeld aangezien deze binnen de eerste 130 overuren vallen. De 20 overuren van de maand mei komen in aanmerking voor de bijkomende 50 uren en mogen dus in de code 51 of 52 worden vermeld. De 30 uren in juni, gepresteerd op een bouwplaats zonder EARS komen niet meer in aanmerking, want voldoen niet aan de voorwaarden voor de bijkomende 50 uren en vallen buiten de eerste 130 uren. De 10 uren op de bouwplaats met EARS komen wel in aanmerking, evenals 20 van de 30 uur van september (het saldo van 10 uren komt niet meer in aanmerking aangezien het contingent van 50 uren is opgebruikt).
Voorbeeld 2 Een werknemer presteert in de maanden januari, februari en maart telkens 40 overuren op een bouwplaats waarvoor een EARS wordt gebruikt. In de maand april presteert hij 30 overuren op bouwplaatsen zonder EARS. In mei presteert hij 20 overuren op een bouwplaats met EARS. Voor de rest van het jaar presteert hij enkel nog overuren op bouwplaatsen zonder EARS.
De overuren van januari (40), februari (40) en maart (40) komen in een code 44 of 45, aangezien zij nog steeds behoren tot de eerste 130 uren. Van de 30 overuren van april komen er nog 10 in aanmerking voor de eerste 130 overuren. De overuren van mei mogen worden vermeld in de code 51 of 52 aangezien zij voldoen aan de voorwaarden voor de bijkomende 50 uren. Alle andere overuren van dat jaar voldoen evenwel niet aan de voorwaarden voor de bijkomende overuren en vallen ook buiten het contingent van de eerste 130 overuren.
```

### fin-overtime-immovable-works-page p-b992be0994d592688fa8c107 (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Beoogt de fiscale maatregel enkel het verplichte gebruik van een EARS of kan een werkgever ook vrijwillig een EARS gebruiken enkel en alleen met het oog op de toepassing van het belastingvoordeel voor 50 bijkomende uren overwerk?
Ingevolge de sociale wetgeving is het gebruik van een EARS verplicht voor bouwplaatsen waar werken worden uitgevoerd voor een bedrag vanaf 800.000,- euro exclusief BTW. In dergelijke gevallen zal de bouwdirectie alle op de bouwplaats aanwezige werkgevers daarvan op de hoogte brengen.
Voor bouwplaatsen waar werken worden uitgevoerd onder die grens is een EARS principieel niet verplicht. Individuele werkgevers kunnen op dergelijke bouwplaatsen toch vrijwillig gebruik maken van een EARS voor hun werknemers die op die bouwplaats tewerkgesteld zijn. In dergelijk geval hebben zij fiscaal recht op de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor de bijkomende 50 overuren die op die bouwplaats gepresteerd worden in het kader van een geregistreerde aanwezigheid.
```

### fin-overtime-immovable-works-page p-135c8b9f9b35237a7197fc1c (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Kan de werknemer die overuren presteert ook zelf aanspraak maken op een belastingvoordeel?
Aan de werknemer wordt inderdaad een belastingvermindering verleend voor de overuren waarvoor bij de werkgever de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing geldt.
Die belastingvermindering wordt ook in de bedrijfsvoorheffing toegepast. Dat betekent dat een werknemer in principe netto meer zal ontvangen in de maand waarin hij het betreffende overwerk heeft gepresteerd omdat er voor die maand minder bedrijfsvoorheffing op zijn loon zal worden ingehouden.
Regels om de verschuldigde bedrijfsvoorheffing vast te stellen
```

### fin-overtime-immovable-works-page p-5d6b3b3716d71cb1b0d4a142 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Op welke bedrijfsvoorheffing mag de gedeeltelijke vrijstelling van doorstorting worden toegepast?
De gedeeltelijke vrijstelling van doorstorting mag worden toegepast op de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op het gepresteerde overwerk op voorwaarde dat die bedrijfsvoorheffing volledig op de bezoldigingen wordt ingehouden.
Het bedrag van de niet te storten bedrijfsvoorheffing moet dus niet worden beperkt tot de bedrijfsvoorheffing op de bezoldigingen die daadwerkelijk betrekking hebben op het door de werknemer gepresteerde overwerk, maar kan ook worden aangerekend op de andere (gewone) bezoldigingen van de werknemer die in dezelfde aangifte-bedrijfsvoorheffing is opgenomen.
```

### fin-overtime-immovable-works-page p-dceaefc2d5de6a0ee74fc554 (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Vanaf wanneer heeft een schuldenaar van de bedrijfsvoorheffing recht op de gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor de 50 bijkomende overuren bovenop de 130 eerste overuren?
Vanaf 1 april 2014 en vanaf het ogenblik dat de werkgever voor de betrokken bouwplaats een EARS gebruikt voor de periode waarin de 50 bijkomende overuren worden gepresteerd, kunnen de schuldenaars van de bedrijfsvoorheffing aanspraak maken op een gedeeltelijke vrijstelling van doorstorting van bedrijfsvoorheffing voor 50 bijkomende overuren bovenop de eerste 130 overuren.
Dit betekent dat geen enkele vrijstelling van doorstorting van bedrijfsvoorheffing kan worden verleend voor de overuren die boven de 130 eerste overuren worden gepresteerd indien deze werden gepresteerd in een periode voorafgaand aan het effectieve gebruik van een EARS door de betrokken werkgever voor de bouwplaatsen waar de overuren werden gepresteerd.
```

### personal-income-tax-reform-act-2026-07-15 p-d8667bfabf2ab633b8052b27 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Art. 47. In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 44 van deze wet, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt aangevuld met een streepje, luidende:
"- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.";
2° in het tweede lid worden de woorden "130 uren" telkens vervangen door de woorden "180 uren";
3° het derde lid wordt opgeheven;
4° het vierde lid, dat het derde lid wordt, wordt vervangen als volgt:
"Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.";
5° in het vijfde lid, dat het vierde lid wordt, worden de woorden "130 uren" vervangen door de woorden "180 uren" en worden de woorden "voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf".
```

### personal-income-tax-reform-act-2026-07-15 p-6e409bb31c9deec5af3084c8 (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Art. 48. In artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 45 van deze wet, worden de volgende wijzigingen aangebracht:
1° in het zesde lid worden de woorden "eerste 130 uren" vervangen door de woorden "eerste 180 uren";
2° het zevende lid wordt opgeheven;
3° het achtste lid, dat het zevende lid wordt, wordt vervangen als volgt:
"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.";
4° in het negende lid, dat het achtste lid wordt, worden de woorden "maximum van 130 uren overwerk" vervangen door de woorden "maximum van 180 uren overwerk" en worden de woorden "of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf";
5° het tiende lid, dat het negende lid wordt, wordt aangevuld met de zin "De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid."
```

### personal-income-tax-reform-act-2026-07-15 p-37e6893031054149d376ced9 (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Art. 49. Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.
TITEL 8. - BEZOLDIGINGEN VAN JONGE SPORTERS
```

### personal-income-tax-reform-act-2026-07-15 p-7a782c83d8bbe0f03aaf18e5 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Art. 50. In artikel 171, 4°, j), van hetzelfde Wetboek, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de programmawet van 27 december 2021, worden de woorden "16 jaar" vervangen door de woorden "15 jaar".
```

### income-tax-code-art-275-1-historical p-b1ca695592cb0ae9d1e9a940 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3)

```text
Art. 2751, zesde lid, en zevende lid (opgeheven), en achtste lid, dat zevende lid wordt (vervangen), en negende lid, dat achtste lid wordt, en tiende lid, dat negende lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 48 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
(...)
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### income-tax-code-art-275-1-historical p-0550529dd339d4094583f07d (cited by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3; excerpt; retrieve the complete passage with source.passages)

```text
[... 1743 characters before]
iek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 (...). Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker 
[... 745 characters after]
```

### income-tax-code-art-275-1-historical p-328394a86a3ae9478b4af5b5 (context by lk-b97d2f96-2234-4d3b-ac94-1660527ce5e3; excerpt; retrieve the complete passage with source.passages)

```text
Art. 2751, achtste lid (vervangen), treedt in werking op de eerste dag van de maand die volgt op de maand waarin de wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (01.06.2024) (art. 66 en 67, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2024 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedr
[... 614 more characters]
```

### rsz-checkinatwork-faq-2025-10-15 p-b110ea43f6575c2a46fbc045 (context by lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8)

```text
• Het nummer van de aangifte van werken
• Het type registratie IN of OUT.
20 Moet een werkgever een smartphone voorzien?
De keuze voor het registratiemiddel ligt bij de aannemer. Als de aannemer kiest voor registratie via
een smartphone, moeten hierover duidelijke afspraken worden gemaakt met de werknemer. De
afspraken kunnen vastgelegd worden in het arbeidsreglement of arbeidscontract. De werkgever kan
de smartphone verstrekken, maar werknemers kunnen ook hun eigen smartphone gebruiken. Als de
werknemer zijn eigen smartphone gebruikt, heeft hij recht op een vergoeding van 7 euro (zie
Collectieve Arbeidsovereenkomst). Als de werknemer niet akkoord gaat met de afspraken en zijn
eigen smartphone weigert te gebruiken, heeft hij geen recht op deze vergoeding.
21 Kan de werkgever de registraties doen van zijn personeel?
Nee, de personeelsleden die onderhouds- of schoonmaakwerken van onroerende goederen
verrichten moeten zichzelf registreren in CIAO bij aanvang van de activiteiten en de rustpauze en aan
het einde van de activiteiten en de rustpauze.
22 Is het verplicht om de QR-code op de werkplek te plaatsen?
Nee, het is niet verplicht om de QR-code op de werkplek te afficheren, mits er een andere methode
beschikbaar is voor de registratie van activiteiten, zoals een badge via de webservice of een URL.
23 Kan je de QR-code van CheckinatWork (CAW) gebruiken om je te registreren in Check IN and OUT
at work (CIaO)?
Nee, de QR-codes die worden gegenereerd voor CAW en CIaO zijn niet dezelfde. Als je onderhouds-
```

### rsz-checkinatwork-faq-2025-10-15 p-9373eed659b2de95b7ed0bdf (cited by lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8)

```text
of schoonmaakactiviteiten van onroerende goederen uitvoert dan moet je de CIaO QR-code
gebruiken.
24 Moeten hoofdaannemers en onderaannemers hetzelfde registratiemiddel gebruiken?
Nee, de hoofdaannemer en de onderaannemers mogen verschillende registratiemethodes
gebruiken, mits deze methoden gelijkwaardige waarborgen bieden en het begin en einde van de
activiteiten correct worden geregistreerd. Het is belangrijk dat de afspraken hierover schriftelijk
worden vastgelegd, bijvoorbeeld in contracten.
25 Wie voorziet het registratiemiddel voor tijdelijke werknemers, uitzendkrachten of ter beschikking
gestelde werknemers?
De onderneming die gebruik maakt van de tijdelijke werknemers, uitzendkrachten of ter beschikking
gestelde werknemers voorziet het registratiemiddel.
5
26 Welk ondernemingsnummer moeten tijdelijke werknemers, uitzendkrachten en ter beschikking
gestelde werknemers gebruiken in CIaO?
Tijdelijke werknemers, uitzendkrachten en ter beschikking gestelde werknemers gebruiken het
ondernemingsnummer van het uitzendkantoor waarvoor ze werken. De onderneming die gebruikt
maakt van deze werknemers organiseert echter het gebruik van het registratiemiddel en volgt de
registraties op.
27 Kunnen er op één locatie meerdere registratiemiddelen worden gebruikt?
Ja, het is mogelijk om op één locatie meerdere registratiemiddelen te gebruiken. Verschillende
```

### rsz-checkinatwork-faq-2025-10-15 p-7ea66b0ef22f0889aa2ba239 (context by lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8)

```text
aannemers en onderaannemers kunnen elk hun eigen methode toepassen, zolang dit gebeurt
volgens de onderlinge afspraken en geldende regelgeving.
28 Hoe kan ik meerdere locaties ingeven in CIaO?
Voor werknemers die werken op meerdere locaties hebben we enkele pragmatische oplossingen
uitgewerkt die afhankelijk zijn van de situatie waarin de werknemer zich bevindt. Bekijk de
pragmatische oplossingen op onze portaalsite.
29 Waar kan ik de CIaO-applicatie downloaden?
CIaO is een online webservice. Er hoeft geen app te worden gedownload. Werknemers kunnen de QR-
code scannen of een URL gebruiken om toegang te krijgen tot de toepassing via deze link. Werkgevers
kunnen de managementapplicatie gebruiken via de portaalsite van de sociale zekerheid om de
aanwezigheidsregistraties in te kijken.
30 Moeten werknemers hun locatie via GPS delen?
Nee, locatiebepaling via GPS is niet verplicht. Werknemers kunnen kiezen tussen automatische
locatiebepaling of het handmatig invoeren van een adres. Werkgevers en werknemers kunnen
onderling schriftelijke afspraken maken waarin de werknemer akkoord gaat met locatiebepaling via
GPS.
31 Wat is de noodprocedure bij systeemstoringen?
Indien de systemen (webservice en/of eigen applicatie) niet werken, is er een noodprocedure
beschikbaar op de portaalsite van de sociale zekerheid.
32 Hoe moet ik een QR-code aanmaken om de CIaO registraties te kunnen uitvoeren?
```

### rsz-checkinatwork-faq-2025-10-15 p-704ad14f90013fc9041292c9 (cited by lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8)

```text
Veelgestelde vragen over Check In and Out at Work (CIaO)
*Laatst bijgewerkt op 15/10/2025
Wat, wanneer en wie?
1 Wat is CIaO en wie is erbij betrokken?
CIaO (Check In and Out at Work) is een systeem voor het registreren van de begin- en eindtijden van
prestaties en rustpauzes van mensen die onderhouds- of schoonmaakactiviteiten uitvoeren. Het doel
is om meer transparantie te bieden over de aanwezigheid op de werkplek. Dit geldt specifiek voor
werknemers die onroerende goederen schoonmaken in opdracht van een derde partij, vanaf 1
september 2024. Het is verplicht voor elke werknemer die bepaalde schoonmaakactiviteiten uitvoert
in België.
2 Wat is de wettelijke basis en wanneer gaat het in?
De wettelijke basis voor de CIaO aanwezigheidsregistratie is vastgelegd in de Programmawet van
26/12/2022, titel 4, hoofdstuk 1, artikel 22 tot 48, en hoofdstuk 2, artikel 49 (§9 artikel 30 bis van de
wet van 27/06/69). Alleen schoonmaakactiviteiten in opdracht van derden vallen onder deze
verplichting.
Vanaf 1 september 2024 is de registratie van het begin, het einde van de prestaties en de rustpauzes
verplicht voor specifieke schoonmaakactiviteiten. Tot en met 30 april 2025 is er echter een
gedoogperiode in voege. De maatregel treedt op 1 mei 2025 definitief in werking.
3 Zijn er drempelwaarden van toepassing voor de CIAO registratie?
Ja, de waarde van het hoofdcontract waarbinnen je werkt bepaalt of CIaO van toepassing is. In
```

### rsz-checkinatwork-faq-2025-10-15 p-4df8753d33f184739255ac32 (cited by lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8)

```text
afwezigheid van een koninklijk besluit tot uitvoering van art. 49 van de programmawet van
26/12/2022, blijven de voorwaarden voor de aangifte van schoonmaakwerken dezelfde als die voor
alle andere werken die vallen onder art. 30bis van de wet van 27 juni 1969. Met andere woorden,
werken in onroerende staat met een waarde van meer dan 30.000 euro zonder onderaannemer,
meer dan 5.000 euro met 1 onderaannemer en minder dan 5.000 euro met 2 of meer
onderaannemers moeten worden aangegeven. De waarde van de werken in onroerende staat
(schoonmaak en geen schoonmaak) van het hoofdcontract bepaalt of CIaO van toepassing is op de
onderhouds- of schoonmaakactiviteiten die onder hetzelfde contract vallen.
Kortom, als er een Aangifte van Werken nodig is of als de schoonmaakactiviteiten aan een bestaande
Aangifte van Werken worden toegevoegd, dan is de CIAO aanwezigheidsregistratie van toepassing
op de onderhouds- en schoonmaakactiviteiten die onder hetzelfde contract vallen.
4 Kan ik CIaO gebruiken als de drempelwaarden voor werken in onroerende staat niet worden
overschreden?
Ja, dat kan. Als de schoonmaakonderneming de aanwezigheid van zijn werknemers op al zijn
contracten wil registreren (ongeacht de drempelwaarden of het aantal onderaannemers), is het
technisch mogelijk om een Aangifte van Werken in te dienen die deze aanwezigheidsregistratie
mogelijk maakt. Een Aangifte van Werken is nodig om de aanwezigheidsregistraties te kunnen
registreren.
5 Wat gebeurt er bij een overname van een contract?
Als een contract met een opdrachtgever wordt overgenomen door een andere aannemer, moet er
```

### rsz-checkinatwork-faq-2025-10-15 p-7c868be1bb51cd35745f94eb (context by lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8)

```text
een nieuwe Aangifte van Werken worden ingediend. Het nieuwe aangiftenummer moet worden
gecommuniceerd aan de medewerkers, bijvoorbeeld door het verdelen van een QR-code. Wanneer
schoonmakers zich registreren, wordt het identificatienummer van de nieuwe onderneming
automatisch ingevuld. Indien er meerdere werkgevers zijn, moet de werknemer zelf het juiste
nummer kiezen uit een lijst. Als de medewerker zich per ongeluk registreert met het
ondernemingsnummer van de vorige werkgever, zal dit een opmerking genereren in het systeem.
1
6 Ik werk op een werf waar zowel schoonmaakactiviteiten als andere activiteiten in onroerende staat
(bv. bouwactiviteiten) plaatsvinden die ook onder de 30bis wetgeving vallen. Op wie is CIAO van
toepassing op zo’n ‘gemengde’ werf?
Registreren met CIaO is verplicht voor alle personen die onderhouds- of schoonmaakactiviteiten
uitvoeren voor een contract dat op een Aangifte van Werken in onroerende staat is gemeld. Er
kunnen zich verschillende situaties voordoen:
Situatie 1: Een aannemer heeft een contract met zowel bouw- als schoonmaakactiviteiten in
onroerende staat. Er bestaat een Aangifte van Werken waarop het contract van de aannemer is
gemeld. De aannemer voert zelf enkel bouwwerkzaamheden uit. Onderaannemers voeren de
schoonmaakactiviteiten uit.
➔ CIAO is NIET van toepassing op de werknemers van de aannemer die enkel
bouwwerkzaamheden verricht. Let op, CheckinatWork (ook wel bekend als CAW) is
mogelijks wel van toepassing: als de optelsom van de hoofdcontracten op dezelfde Aangifte
```

### rsz-checkinatwork-faq-2025-10-15 p-fbd557c43ffbcc5ca9bafe79 (context by lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8)

```text
en een IN aan het einde van de pauze.
b. CheckinatWork (CAW):
➔ CAW is een systeem voor het registreren van aanwezigheden van werknemers op
78een werkplaats waar werken in onroerende staat plaatsvinden. Het gaat over
werken die vallen onder de artikel 30bis wetgeving, met uitzondering van
onderhouds- of schoonmaakactiviteiten.
➔ CAW bestaat enkel uit één aanwezigheidsregistratie per werkdag en per aangifte
van werken.
8 Bestaat er een link tussen Check IN and OUT at work en CheckinatWork?
Ja, er bestaat een link tussen Check IN and OUT at work (CIaO) en Checkinatwork (CAW). De eerste
IN van de werkdag in CIaO wordt ook geregistreerd in CAW. Zo weet de aannemer wie er precies
aanwezig is op de werkplek wanneer hij CAW consulteert.
Registraties in CAW worden echter niet opgenomen in CIaO.
9 Ik doe onderhouds- en schoonmaakactiviteiten. Moet ik me nog registreren met CheckinatWork?
Nee, mensen die onderhouds- of schoonmaakactiviteiten uitvoeren die op een Aangifte van Werken
staan gemeld zijn verplicht om zich te registreren via CIaO. Zij moeten echter niet registreren met
CheckinatWork (CAW). CIaO is enkel van toepassing op onderhoud- of schoonmaakactiviteiten.
CAW is van toepassing op alle andere werken in onroerende staat. Wil je meer weten over de
CheckinatWork registraties, klik dan hier.
10 Ik voer werken in onroerende staat uit die onder de 30bis wetgeving vallen. Is CIAO van toepassing?
```

### rsz-checkinatwork-faq-2025-10-15 p-46534e39e9fd84e2639f95b4 (cited by lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8)

```text
JA als
• er onderhouds- of schoonmaakactiviteiten plaatsvinden
EN
• het hoofdcontract waaronder de werken vallen de drempelwaarden voor werken
in onroerende staat overschrijdt. Er is dus een Aangifte van Werken nodig.
NEE als
• de werken in onroerende staat geen onderhouds- of schoonmaakactiviteiten
betreffen
OF als
• het hoofdcontract waaronder de werken vallen de drempelwaarden voor werken
in onroerende NIET overschrijdt. Er is geen Aangifte van Werken nodig.
11 Wie moet de aanwezigheid van werknemers melden?
De werknemer zelf is verantwoordelijk voor het registreren van de aanwezigheid op de werkplaats,
op het moment van de activiteit. De registratie moet worden uitgevoerd door de werknemer, met
behulp van de door de werkgever verstrekte middelen zoals een QR-code of een andere methode.
12 Moeten teamleiders en opleiders zich ook registreren?
Ja, iedereen die schoonmaakactiviteiten uitvoert in een onroerende staat, moet zich registreren bij
CIaO, ongeacht hun functie. Dit geldt ook voor bedienden, teamleiders, en opleiders van
schoonmaaktechnieken. Het geven van opleidingen wordt gezien als een schoonmaakactiviteit,
3
```

### rsz-checkinatwork-faq-2025-10-15 p-a5cca96412b7fbde97c15663 (context by lk-23dde4ba-fea7-4da0-81b1-dc3c32454ff8)

```text
waardoor ook opleiders zich moeten registreren.
13 Moeten zelfstandigen en hun helpers zich registreren?
Ja, zelfstandigen en hun helpers die onderhouds- of schoonmaakactiviteiten uitvoeren in functie van
een contract dat staat aangegeven in een Aangifte van Werken moeten deze activiteiten registreren
in CIaO.
14 Welke activiteiten beschouwen we als onderhouds- of schoonmaakactiviteiten in onroerende
staat?
Op onze website socialsecurity.be vindt u een pagina met een overzicht van de werken die de
overheid beschouwt als schoonmaak- of onderhoudsactiviteiten: klik hier.
Vindt u uw activiteit niet terug in deze lijst? Neem dan contact met ons op via contractanten@rsz.be
.
15 Welke activiteiten beschouwen we NIET als onderhouds- of schoonmaakactiviteiten in onroerende
staat?
Het onderhouden of schoonmaken van roerende goederen wordt NIET geviseerd door de Check IN
and OUT verplichting. Mensen die treinen, vliegtuigen, auto’s, vrachtwagens, etc. kuisen moeten zich
dus niet verplicht registreren met CIaO.
16 Moeten tijdelijke werknemers, uitzendkrachten en ter beschikking gestelde werknemers zich
registreren met CIaO?
Ja, tijdelijke werknemers, uitzendkrachten en ter beschikking gestelde werknemers die onderhouds-
of schoonmaakactiviteiten uitvoeren voor een gebruiker die werken in onroerende staat verricht
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-2c1c256e6620333a0ccd02fe (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6. (vanaf 2026-12-11 tot 2026-12-31)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-9b5e68cee2f72f0f9e49c5c4 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-838bfd55a70c736453870119 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
- boorbedrijf
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
BIJLAGE 23 (vanaf 2025-03-02)
Bijlage 23. Onderdelen van de opleiding voor de monsternemer, vermeld in artikel 53/1, §6, en 53/2, §6
De opleiding bestaat uit ten minste de volgende onderdelen:
1° een theoretisch onderdeel:
a) de kwaliteitsprocedures en technische procedures van het erkende laboratorium in wiens opdracht de monsternemer monsternames wenst uit te voeren en dit met betrekking tot het nemen van bodemmonsters conform het BOC of het BAM;
b) het VLAREL inzake de registratie als monsternemer;
c) het BAM inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
d) het BOC inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
2° een praktisch onderdeel:
a) het correct uitvoeren van een monstername conform het BAM voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
b) het correct uitvoeren van een monstername conform het BOC voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
c) de bewaring en het transport van bodemmonsters;
d) de bediening en het onderhoud van alle apparatuur in het kader van monsternames.
```

### flemish-vlarel-2010 p-703c7f8145ff1a2b35f861e6 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
ART. 55. (vanaf 2025-01-01 tot 2026-12-31)
```

### flemish-vlarel-2010 p-5e66257c3c50671a5a39ea76 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-40af349db8ce4902ccd16f5e (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-92c93f871f810ae9ca235d5a (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3016bfd2fa006a2eabd3c424 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
ART 58. (vanaf 2027-01-01)
In artikel 54/1, §2, eerste lid, 1°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013, vervangen bij het besluit van de Vlaamse Regering van 18 maart 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 31 januari 2025, wordt de zinsnede “1° tot en met 10°, 12°, b), 13° en 15°” vervangen door de zinsnede “1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-450c9af4a634cdc988605120 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
ART 59. (vanaf 2027-01-01)
In artikel 55, §2/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019 worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt de zinsnede “of een milieucoördinator als vermeld in artikel 6, 3°, a),” opgeheven;
2° het derde en het vierde lid worden opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-94e6a3a7c2f4cc3db956e103 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
ART 60. (vanaf 2027-01-01)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-320a489a5918e8f01b126bcd (context by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
ART 75. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-0e8c2a379fa91ff41f199a3a (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
ART 51. (vanaf 2027-01-01)
In artikel 4, 43°, a), van het VLAREL van 19 november 2010, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013 en vervangen bij het besluit van de Vlaamse Regering van 31 januari 2025, wordt de zinsnede “2°, d), 3°, 4°, a) en e)” vervangen door de zinsnede “2°, d), 4°, a) en e)”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-9c71cff23ff7ea37b50ee366 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
ART 52. (vanaf 2027-01-01)
In artikel 6 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 juni 2024, worden de volgende wijzigingen aangebracht:
1° punt 3° wordt opgeheven;
2° in punt 4° wordt de zinsnede “artikel 4.1.9.1.2, §3,” vervangen door de zinsnede “artikel 4.1.9.2.2, §2 en 3,”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ffd13984297c0ee266b3748e (context by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
ART 53. (vanaf 2027-01-01)
In hoofdstuk 4, afdeling 3, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 december 2024, wordt onderafdeling 3, die bestaat uit artikel 18 en 19, opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3a03fceab1e064b7456bbe8b (context by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
Art. 4.1.9.2.2. §1. Met behoud van de toepassing van artikel 3.2.3 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid beschikt de milieucoördinator over voldoende kennis van de milieuregelgeving die van toepassing is op de ingedeelde inrichtingen of activiteiten waarop zijn aanstelling betrekking heeft. De milieucoördinator bezit de nodige technische kennis om mogelijke milieuproblemen binnen die ingedeelde inrichtingen of activiteiten te bestuderen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-f2816fb8b96d4590983c61b3 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
§2. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “A” zijn aangeduid of voor de milieutechnische eenheid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor master als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
3° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59, II.60 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsinterne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° met vrucht een overgangscursus van het tweede naar het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
3° beschikken over de erkende beroepskwalificatie van milieucoördinator type A, ingeschaald op niveau 7 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ae9c7e6c4331f20c3e1b730c (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
§3. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “B” zijn aangeduid of voor de milieutechnische een-heid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat en die geen inrichting of activiteit als vermeld in paragraaf 2 omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsin-terne milieuzorg;
3° een diploma van het hoger beroepsonderwijs of een studiebewijs dat krachtens een wettelijke norm, een Europese richtlijn of een internationale overeenkomst hiermee als gelijkwaardig wordt erkend, als vermeld in artikel II.176 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor gegradueerden als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° een diploma secundair onderwijs of een gelijkwaardig getuigschrift of certificaat, uit een afstudeerrichting voor secundair onderwijs als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsinterne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau hebben afgerond die verstrekt is door een opleidingscentrum, dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° beschikken over de erkende beroepskwalificatie van milieucoördinator type B, ingeschaald op niveau 6 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Een persoon die voor 3 november 2026 ingeschreven was voor de cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau, vermeld in het tweede lid, en die de opleiding met vrucht afrondt, wordt voor de toepassing van het eerste lid, 3° en 4°, geacht te beschikken over een diploma uit een afstudeerrichting als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-aa74449171bcb7b198ee4ed7 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
§4. De milieucoördinator schoolt zich permanent bij inzake milieuweten-schappen, inclusief milieutechnologie en -recht door relevante bijscholingen te volgen.
De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als normale werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit. De kosten die horen bij de bijscholing, worden vergoed door de exploitant.
De milieucoördinator is vrijgesteld van de jaarlijkse bijscholing in een kalenderjaar voor het aantal uren dat die in datzelfde kalenderjaar de aanvullende vorming volgt, vermeld in paragraaf 2 en 3.
```

### flemish-vlarel-2010 p-15816095063903bab7f00bb9 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
ART. 18. (vanaf 2025-03-02 tot 2026-12-31)
```

### flemish-vlarel-2010 p-61589741969e7d047a5f0253 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
§ 1. De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de milieucoördinator, vermeld in artikel 6, 3°, a), voor het uitoefenen van de functie bij inrichtingen, aangeduid met de kenletter A in de vijfde kolom van de lijst van de als hinderlijk beschouwde inrichtingen, vastgesteld in de indelingslijst vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid:
1° een natuurlijke persoon zijn;
2° de graad van master of een daarmee gelijkgeschakelde graad bezitten;
3° in het bezit zijn van een getuigschrift van aanvullende vorming voor milieucoördinatoren van het eerste niveau of van het overgangsniveau dat, nadat de persoon het vastgelegde onderricht heeft gevolgd en geslaagd is voor het examen, vermeld in bijlage 2, die bij dit besluit is gevoegd, uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, a) ;
4° ...
```

### flemish-vlarel-2010 p-b5a98072ab1244c4ff762767 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
§ 2. De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de milieucoördinator, vermeld in artikel 6, 3°, a), voor het uitoefenen van de functie bij inrichtingen, aangeduid met de kenletter B in de vijfde kolom van de lijst van de als hinderlijk beschouwde inrichtingen, vastgesteld in de indelingslijst vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid:
1° een natuurlijke persoon zijn;
2° minstens de graad van bachelor of een daarmee gelijkgeschakelde graad bezitten;
3° in het bezit zijn van een getuigschrift van aanvullende vorming voor milieucoördinatoren van het tweede niveau dat, nadat de persoon het vastgelegde onderricht heeft gevolgd en geslaagd is voor het examen, vermeld in bijlage 2, die bij dit besluit is gevoegd, uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, a) ;
4° ...
```

### flemish-vlarel-2010 p-73173c2c41d52c6a8d576ae2 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
ART. 28. (vanaf 2025-03-02 tot 2026-12-31)
```

### flemish-vlarel-2010 p-22bcfafe5ee0b32b7c9ec273 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
§ 2. Voor de toepassing van artikel 25/1, 25/2 en 53/3, § 1, 10° wordt verstaan onder beschikken over : ofwel zelf beschikken over, ofwel op continue basis ter beschikking hebben via :
1° een werknemer die zich via arbeidsovereenkomst ertoe verbindt om tegen loon en onder het gezag van de bodemsaneringsdeskundige arbeid te verrichten;
2° een zelfstandige op voorwaarde dat hij zijn dienstverlening met betrekking tot die kennis of ervaring maximaal aan drie bodemsaneringsdeskundigen ter beschikking stelt.
```

### flemish-vlarel-2010 p-ee65ef8e6b5eb45aab9672b2 (context by lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-eeeb36bf7260f9a9679f5e85 (context by lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (cited by lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6. (vanaf 2026-01-01 tot 2026-12-10)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-249bc6a48b44d16b96006a10 (cited by lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (cited by lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-3e94edd49a4a8fa500f0f6fc (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
ART. 56. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-bb6610a94e53cb2832426130 (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
§ 1. De bevoegde afdeling publiceert op haar website de voorwaarden, de modaliteiten die moeten zijn vervuld bij de indiening van de erkenningsaanvraag, de procedure en de lijsten van de erkende personen. Op vraag van de erkenninghouder kunnen gegevens van de erkende persoon niet gepubliceerd worden op de website van de bevoegde afdeling.
```

### flemish-vlarel-2010 p-c76831eca22b2d101bb75219 (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
§ 2. De bevoegde afdeling verschaft op eenvoudig verzoek alle algemene informatie over de procedure tot erkenning en de toepassing van de erkenningsvoorwaarden.
```

### flemish-vlarel-2010 p-112460de9129c6bb3c5fad0f (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
§ 5. De gelijkwaardigheid van een bepaalde titel ten aanzien van een erkenning geldt voor alle andere identieke titels.
```

### flemish-vlarel-2010 p-de2d4314ea4e844ae97d4496 (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
§ 6. De titel die gelijkwaardig wordt bevonden aan een erkenning als vermeld in artikel 6, wordt opgenomen in de lijst van gelijkwaardige titels die wordt gepubliceerd op de website van de bevoegde afdeling.
```

### flemish-vlarel-2010 p-a4039eafd2c4dd2bc7214ccc (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
ART 37. (vanaf 2019-10-01)
De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2) :
1° beschikt minstens over de apparatuur, vermeld in bijlage 8, die bij dit besluit is gevoegd;
2° kan de nodige software voor het uitvoeren van zijn taken hanteren en de resultaten ervan correct interpreteren;
3° houdt een kwaliteitshandboek bij dat minstens de inhoud, vermeld in bijlage 7, die bij dit besluit is gevoegd, bevat;
4° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
5° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de discipline geluid en trillingen door jaarlijks een bijscholing van minstens acht uur te volgen;
6° keurt de sonometers die door de overheden, belast met de controle op de toepassing van de wet Geluidshinder en de uitvoeringsbesluiten ervan, worden aangeboden, en levert daarvan een attest af dat de deugdelijkheid en de nauwkeurigheid van de apparatuur waarborgt voor een periode van twaalf maanden;
7° heeft geen rechtstreeks belang in een bedrijf dat apparaten, toestellen of andere akoestische producten die met geluidsmeting of lawaaibestrijding te maken hebben, fabriceert of verhandelt.
8° houdt de logboeken en de procedures, vermeld in bijlage 7/1, die bij dit besluit is gevoegd, ten minste vijf jaar bij;
9° kalibreert de meetapparatuur op de tijdstippen die hieronder aangegeven worden, en houdt de resultaten daarvan bij in een logboek :
a) eerstelijnskalibratie : ijking van meetapparatuur voor en na elke meting;
b) tweedelijnskalibratie : jaarlijkse reciproque ijking van meetapparatuur met behulp van een extern gekalibreerd referentiemeetapparaat;
c) derdelijnskalibratie : tweejaarlijkse externe ijking van een referentiemeetapparaat;
10° houdt de meetgegevens van onderzoeken in het kader van de erkenning ten minste vijf jaar bij.
11° mag zijn erkenning niet gebruiken als :
a) hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
b) de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
c) hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
d) er financiële banden zijn tussen hem en de opdrachtgever;
```

### flemish-vlarel-2010 p-12ac68192c4242feb91982df (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
20° compendium : bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden;
21° code van goede praktijk : door de bevoegde afdeling aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen, vermeld in dit besluit;
22° deeldomein afvalwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de emissiegrenswaarden voor afvalwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
23° deeldomein oppervlaktewater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor oppervlaktewater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
24° deeldomein grondwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor grondwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
25° deeldomein drinkwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot het besluit van de Vlaamse Regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie. Die concentratieniveaus kunnen door de minister vastgelegd worden.
26° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
27° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
28° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
29° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;
31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;
32° Mestbank : de afdeling Mestbank van de Vlaamse Landmaatschappij;
33° Mestdecreet : het Mestdecreet van 22 december 2006;
34° gps-datalogger : systeem dat plaats en tijdstip van een monsterneming ondubbelzinnig registreert op basis van global positioning;
35° het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet : het methodenboek met bemonsterings- en analysemethodes voor meststoffen, bodem en diervoeders in het kader van het Mestdecreet, vermeld in artikel 61, § 8, eerste lid, van het Mestdecreet;
36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;
37° VMM : Vlaamse Milieumaatschappij;
38° ...;
39° ...;
```

### flemish-vlarel-2010 p-f74e9e4c95cd430f64135d4a (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
40° ...;
41° ...
42° agentschap Onroerend Erfgoed : het agentschap Onroerend Erfgoed van het beleidsdomein Omgeving;
43° bevoegde afdeling :
a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;
b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;
c) voor de erkenning, vermeld in artikel 6, 5°, c) en d): de Mestbank;
d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;
e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;
f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;
g) voor de registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid of de registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan: de Mestbank;
h) ...;
i) voor de erkenning, vermeld in artikel 6, 1°, h): de entiteit binnen de VMM die bevoegd is voor de erkenning van deskundigen overstromingsattest;
44° ...
45° titel III van het VLAREM : het besluit van de Vlaamse Regering van 16 mei 2014 houdende bijkomende algemene en sectorale milieuvoorwaarden voor GPBV-installaties;
46° verordening nr. 1005/2009 : verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
47° verordening nr. 517/2014 : verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
48° verordening nr. 2015/2066 : uitvoeringsverordening (EU) 2015/2066 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen die gefluoreerde broeikasgassen bevattende elektrische schakelinrichtingen installeren, servicen, onderhouden, repareren of buiten dienst stellen of gefluoreerde broeikasgassen terugwinnen uit stationaire elektrische schakelinrichtingen;
49° verordening nr. 2015/2067 : uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat;
50° verordening nr. 304/2008 : verordening (EG) nr. 304/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van bedrijven en personeel op het gebied van stationaire brandbeveiligingssystemen en brandblusapparaten die bepaalde gefluoreerde broeikasgassen bevatten;
```

### flemish-vlarel-2010 p-7fc6019a34d12a819c34a36c (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
51° verordening nr. 306/2008 : verordening (EG) nr. 306/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van personeel voor de terugwinning van bepaalde oplosmiddelen op basis van gefluoreerde broeikasgassen uit apparatuur;
52° verordening nr. 307/2008 : verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen;
53° gefluoreerde broeikasgassen : fluorkoolwaterstoffen, perfluorkoolstoffen, zwavelhexafluoride en andere broeikasgassen die fluor bevatten als vermeld in bijlage I van verordening nr. 517/2014, afzonderlijk of in een mengsel;
54° ozonlaagafbrekende stoffen : de stoffen die zijn opgenomen in bijlage I van verordening nr. 1005/2009, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of geregenereerde stoffen betreft;
55° koelinstallatie : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
56° ton CO2-equivalent : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
57° aardopwarmingsvermogen : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening nr. 517/2014 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van verordening nr. 517/2014;
58° brandbeveiligingsapparatuur : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
59° instantie die het sectorale opleidingsbeleid ondersteunt : een instantie die het sectorale opleidingsbeleid ondersteunt zoals bepaald in de collectieve arbeidsovereenkomsten van de sectoren voor het Garagebedrijf (P.C. 112), het Koetswerk (P.s.C. 149.02), de Metaalhandel (P.s.C. 149.04) en de Terugwinning van metalen (P.s.C. 142.01);
60° klimaatregelingsapparatuur in bepaalde motorvoertuigen : de apparatuur die hoofdzakelijk bedoeld is om de luchttemperatuur en de vochtigheid in de passagiersruimte van een voertuig te regelen;
61° elektrische schakelinrichtingen : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
62° installatie : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
63° onderhoud : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening nr. 517/2014 en artikel 23 van verordening nr. 1005/2009 die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
64° reparatie : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
65° buitendienststelling : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
66° terugwinning : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
67° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
68° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
69° VLAREMA: het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
```

### flemish-vlarel-2010 p-32af783b4909785f1322ab00 (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
§ 1. Voor de toepassing van dit besluit wordt verstaan onder :
1° wet Geluidshinder : de wet van 18 juli 1973 betreffende de bestrijding van de geluidshinder;
2° decreet Milieubeleid : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° ...;
4° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° besluit inzake het onderhoud en nazicht van centrale stooktoestellen : het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van stooktoestellen voor verwarming van gebouwen of voor de aanmaak van warm verbruikswater;
6° het departement: het Departement Omgeving;
7° ...
8° ...
9° ...
10° ...
11°...
12° ...
13° ...
14° ...
15° het één-loket : het ondernemingsloket, vermeld in het besluit van de Vlaamse Regering van 11 december 2009 tot gedeeltelijke omzetting van artikel 6 en 8 van Richtlijn 2006/123/EG van het Europees Parlement en de Raad van 12 december 2006 betreffende diensten op de interne markt;
16° de minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
17° gebruik van de erkenning : het uitvoeren van bepaalde werkzaamheden of keuringen, het uitoefenen van bepaalde functies, het verstrekken van opleidingen, het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses waarvoor de erkenning geldt;
18° referentielaboratorium : geaccrediteerde organisatie of internationaal of nationaal erkende organisatie die voldoet aan de eisen van ISO/IEC 17043 en die programma's van geschiktheidsbeproeving organiseert voor de laboratoria, vermeld in artikel 6, 5°, voor een gedeelte van een pakket of een volledig pakket als vermeld in bijlage 3, die bij dit besluit is gevoegd, in voorkomend geval op concentratieniveaus die door de minister vastgelegd kunnen worden;
19° drinkwater : water, bestemd voor menselijke consumptie, als vermeld in het artikel 2.1.2. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
```

### flemish-vlarel-2010 p-2bdcd3c7fe1ec29387601495 (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
20° compendium : bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden;
21° code van goede praktijk : door de bevoegde afdeling aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen, vermeld in dit besluit;
22° deeldomein afvalwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de emissiegrenswaarden voor afvalwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
23° deeldomein oppervlaktewater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor oppervlaktewater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
24° deeldomein grondwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor grondwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
25° deeldomein drinkwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot het besluit van de Vlaamse Regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie. Die concentratieniveaus kunnen door de minister vastgelegd worden.
26° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
27° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
28° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
29° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;
31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;
32° Mestbank : de afdeling Mestbank van de Vlaamse Landmaatschappij;
33° Mestdecreet : het Mestdecreet van 22 december 2006;
34° gps-datalogger : systeem dat plaats en tijdstip van een monsterneming ondubbelzinnig registreert op basis van global positioning;
35° het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet : het methodenboek met bemonsterings- en analysemethodes voor meststoffen, bodem en diervoeders in het kader van het Mestdecreet, vermeld in artikel 61, § 8, eerste lid, van het Mestdecreet;
36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;
37° VMM : Vlaamse Milieumaatschappij;
38° ...;
39° ...;
```

### flemish-vlarel-2010 p-dd21ee0031dfe004fad89eaa (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
40° ...;
41° ...
42° agentschap Onroerend Erfgoed : het agentschap Onroerend Erfgoed van het beleidsdomein Omgeving;
43° bevoegde afdeling :
a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;
b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;
c) voor de erkenning, vermeld in artikel 6, 5°, c) en d): de Mestbank;
d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;
e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;
f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;
g) voor de registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid of de registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan: de Mestbank;
h) ...;
i) voor de erkenning, vermeld in artikel 6, 1°, h): de entiteit binnen de VMM die bevoegd is voor de erkenning van deskundigen overstromingsattest;
44° ...
45° titel III van het VLAREM : het besluit van de Vlaamse Regering van 16 mei 2014 houdende bijkomende algemene en sectorale milieuvoorwaarden voor GPBV-installaties;
46° verordening nr. 1005/2009 : verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
47° verordening nr. 517/2014 : verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
48° verordening nr. 2015/2066 : uitvoeringsverordening (EU) 2015/2066 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen die gefluoreerde broeikasgassen bevattende elektrische schakelinrichtingen installeren, servicen, onderhouden, repareren of buiten dienst stellen of gefluoreerde broeikasgassen terugwinnen uit stationaire elektrische schakelinrichtingen;
49° verordening nr. 2015/2067 : uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat;
50° verordening nr. 304/2008 : verordening (EG) nr. 304/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van bedrijven en personeel op het gebied van stationaire brandbeveiligingssystemen en brandblusapparaten die bepaalde gefluoreerde broeikasgassen bevatten;
```

### flemish-vlarel-2010 p-70776ac28a89af87a215d368 (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
51° verordening nr. 306/2008 : verordening (EG) nr. 306/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van personeel voor de terugwinning van bepaalde oplosmiddelen op basis van gefluoreerde broeikasgassen uit apparatuur;
52° verordening nr. 307/2008 : verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen;
53° gefluoreerde broeikasgassen : fluorkoolwaterstoffen, perfluorkoolstoffen, zwavelhexafluoride en andere broeikasgassen die fluor bevatten als vermeld in bijlage I van verordening nr. 517/2014, afzonderlijk of in een mengsel;
54° ozonlaagafbrekende stoffen : de stoffen die zijn opgenomen in bijlage I van verordening nr. 1005/2009, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of geregenereerde stoffen betreft;
55° koelinstallatie : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
56° ton CO2-equivalent : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
57° aardopwarmingsvermogen : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening nr. 517/2014 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van verordening nr. 517/2014;
58° brandbeveiligingsapparatuur : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
59° instantie die het sectorale opleidingsbeleid ondersteunt : een instantie die het sectorale opleidingsbeleid ondersteunt zoals bepaald in de collectieve arbeidsovereenkomsten van de sectoren voor het Garagebedrijf (P.C. 112), het Koetswerk (P.s.C. 149.02), de Metaalhandel (P.s.C. 149.04) en de Terugwinning van metalen (P.s.C. 142.01);
60° klimaatregelingsapparatuur in bepaalde motorvoertuigen : de apparatuur die hoofdzakelijk bedoeld is om de luchttemperatuur en de vochtigheid in de passagiersruimte van een voertuig te regelen;
61° elektrische schakelinrichtingen : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
62° installatie : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
63° onderhoud : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening nr. 517/2014 en artikel 23 van verordening nr. 1005/2009 die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
64° reparatie : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
65° buitendienststelling : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
66° terugwinning : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
67° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
68° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
69° VLAREMA: het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
```

### flemish-vlarel-2010 p-10feb13475555b3adcffdb45 (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
§ 1. Voor de toepassing van dit besluit wordt verstaan onder :
1° wet Geluidshinder : de wet van 18 juli 1973 betreffende de bestrijding van de geluidshinder;
2° decreet Milieubeleid : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° ...;
4° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° besluit inzake het onderhoud en nazicht van centrale stooktoestellen : het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van stooktoestellen voor verwarming van gebouwen of voor de aanmaak van warm verbruikswater;
6° het departement: het Departement Omgeving;
7° ...
8° ...
9° ...
10° ...
11°...
12° ...
13° ...
14° ...
15° het één-loket : het ondernemingsloket, vermeld in het besluit van de Vlaamse Regering van 11 december 2009 tot gedeeltelijke omzetting van artikel 6 en 8 van Richtlijn 2006/123/EG van het Europees Parlement en de Raad van 12 december 2006 betreffende diensten op de interne markt;
16° de minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
17° gebruik van de erkenning : het uitvoeren van bepaalde werkzaamheden of keuringen, het uitoefenen van bepaalde functies, het verstrekken van opleidingen, het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses waarvoor de erkenning geldt;
18° referentielaboratorium : geaccrediteerde organisatie of internationaal of nationaal erkende organisatie die voldoet aan de eisen van ISO/IEC 17043 en die programma's van geschiktheidsbeproeving organiseert voor de laboratoria, vermeld in artikel 6, 5°, voor een gedeelte van een pakket of een volledig pakket als vermeld in bijlage 3, die bij dit besluit is gevoegd, in voorkomend geval op concentratieniveaus die door de minister vastgelegd kunnen worden;
19° drinkwater : water, bestemd voor menselijke consumptie, als vermeld in het artikel 2.1.2. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-c4e60d4d7f0c78b10430648c (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
Artikel 76
6. Luidens artikel 76 heeft het te nemen besluit (Met uitzondering van de bepalingen genoemd in artikel 75 van het ontwerp.) uitwerking met terugwerkende kracht, met ingang van 1 juli 2026.
Gevraagd naar een verantwoording voor de terugwerkende kracht, verklaarde de gemachtigde het volgende:
“1 juli 2026 is de datum waarop de herziene RIE omgezet moest zijn en die daarom vooropgesteld werd als datum van inwerkingtreding van het wijzigingsbesluit. Aangezien we deze datum niet gehaald hebben, zal de datum van inwerkingtreding aangepast worden naar een latere datum (allicht 3 november).”
Rekening houdend met hetgeen hiervoor werd opgemerkt over de rechtsgrondbiedende bepalingen van het DABM die worden vervangen bij het decreet van 10 juli 2026 (opmerking 3.2.1), kan hiermee worden ingestemd.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarel-2010 p-adf5222c998169ea3903e6c8 (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-0783415fc995ea87fa41d188 (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-14aee1e494f1d917ca142080 (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-e9fe6adf8511efc897f52738 (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-44cb3ed30a162be9018d15e8 (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
§ 9. ...
```

### flemish-vlarel-2010 p-7854467f0543ccb3765985b2 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
ART. 16. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-46b3e575b85bf330373e3693 (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
ART. 23. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-43463ff6f165fdd432007663 (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
ART. 4. (vanaf 2025-03-02 tot 2026-12-31)
```

### flemish-vlarel-2010 p-d62194cccf309d6badd7ce17 (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6. (vanaf 2027-01-01)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-90dca65d0595dbe20a64e255 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3°...;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.2.2, §2 en 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
```

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-880b45f9edff0c1fba40ae8a (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
ART. 4. (vanaf 2027-01-01)
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-d9bec3a37834d84cdc3003e3 (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
ART. 2. (vanaf 2026-12-11)
Voor de toepassing van dit besluit wordt verstaan onder :
1° de minister : de Vlaamse minister, bevoegd voor het leefmilieu;
2° ...;
3° titel I van het Vlarem : het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning;
4° titel II van het Vlarem : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° de toezichthouder : de toezichthouder, vermeld in artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving;
6° stooktoestel : technisch toestel waarin vaste, vloeibare of gasvormige brandstof verbrand wordt om de gegenereerde warmte te gebruiken voor ruimteverwarming en optioneel voor de aanmaak van warm verbruikswater;
7° stooktoestel aangesloten als type B (open stooktoestel): een stooktoestel aangesloten op een rookgasafvoerkanaal, waarbij de verbrandingslucht ontnomen wordt uit het stooklokaal;
8° stooktoestel aangesloten als type C (gesloten stooktoestel): een stooktoestel, waarvan de verbrandingskamer gesloten is ten opzichte van het stooklokaal. De leidingen voor de aanvoer van de verbrandingslucht en de afvoer van de rookgassen en het eindstuk vormen een geheel met het toestel;
9° centraal stooktoestel : een stooktoestel met een centrale stookketel, en, optioneel, een aparte brander, waarbij de gegenereerde warmte via een geleid en gekanaliseerd transportsysteem gedistribueerd wordt naar meerdere, afzonderlijke ruimten waar deze warmte aangewend wordt om het binnenklimaat van de betreffende ruimte te conditioneren en, optioneel, naar een voorziening voor de productie van warm verbruikswater;
10° nieuw centraal stooktoestel : een centraal stooktoestel dat na de inwerkingtreding van dit besluit een van onderstaande handelingen heeft ondergaan :
a) het stooktoestel werd voor het eerst in gebruik genomen;
b) de ketel of brander van het stooktoestel werd vervangen;
c) het stooktoestel werd verbouwd;
d) het stooktoestel werd verplaatst.
11° bestaand centraal stooktoestel : een centraal stooktoestel dat niet beantwoordt aan de definitie van een nieuw centraal stooktoestel;
12° gasvormige brandstof : elke brandstof die bij een temperatuur van 15 °C onder een druk van 1 bar (0,1 MPa) in een gasvormige toestand verkeert;
13° gastoestel : een centraal stooktoestel, gevoed met gasvormige brandstof;
14° categorie : categorie waartoe een gastoestel behoort naargelang de gebruikte gasvormige brandstof en de technologische kenmerken, overeenkomstig de Europese norm EN 437 en addendum 1 - 1993;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-b0690b4b4186fac732ddacc4 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
15° ...
16° ...
17° ...
18° rookgasafvoerkanaal : constructie, bedoeld voor het afvoeren van de rookgassen;
19° stooklokaal : het lokaal waarin het stooktoestel zich bevindt;
20° bouwjaar : Het bouwjaar van het toestel, bepaald uit de informatie vermeld op de kenplaat van de ketel of brander. Indien geen kenplaat aanwezig is of indien de kenplaat onleesbaar is, dan wordt het bouwjaar van het toestel afgeleid uit de factuur van plaatsing, uit het keuringsrapport of uit de technische documentatie van de ketel. Indien het bouwjaar van de ketel verschilt van het bouwjaar van de brander, wordt het bouwjaar van het stooktoestel gelijkgesteld aan het bouwjaar van de ketel;
21° rookgassen (of verbrandingsproducten) : de gasvormige uitstoot van een stooktoestel als resultaat van de verbranding, met daarin vaste, vloeibare en gasvormige emissies;
22° controleproeven omtrent de goede werking : de controleproeven, beschreven in bijlage I bij dit besluit;
23° rookindex : maat voor de zwarting van de rookgassen van een stooktoestel, gevoed met vloeibare brandstof; het getal dat met de rookindexpomp wordt gemeten tijdens de controleproeven omtrent de goede staat van werking;
24° verbrandingsrendement : het verbrandingsrendement, berekend volgens de formule van Siegert;
25° code van goede praktijk : een geheel van geschreven en publiek toegankelijke regels over de bouw, de plaatsing, de aansluiting, het gebruik en het onderhoud van stooktoestellen, met inbegrip van de
toepasselijke productnormen en de algemeen aanvaarde regels van goed vakmanschap bij de beroepscategorieën in kwestie. Als code van goede praktijk gelden in elk geval :
a) de toepasselijke bepalingen in Belgische wetten en koninklijke besluiten, en in Vlaamse decreten en besluiten;
b) de bij het Belgisch Instituut voor Normalisatie geregistreerde toepasselijke normen;
c) de toepasselijke Europese normen;
d) de regels, uitgegeven door de beroepsfederaties van de fabrikanten en distributeurs van stooktoestellen.
Bij tegenstrijdigheden is de opgegeven volgorde bepalend;
26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;
27° erkend opleidingscentrum vloeibare brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof;
28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-69aadf019756ac9b460fd406 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
29° erkend opleidingscentrum gasvormige brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof;
30° ...;
31° ...;
32° reinigingsattest: het attest dat opgemaakt wordt na het beëindigen van de reinigingsbeurt van het centrale stooktoestel of het rookgasafvoerkanaal;
33° verbrandingsattest: het attest dat opgemaakt wordt na de verbrandingscontrole van het centrale stooktoestel;
34° keuringsrapport: het rapport dat opgemaakt wordt na de keuring voor de eerste ingebruikname van het centrale stooktoestel;
35° ...;
36° ...;
37° schoorsteenveger : persoon, die vakbekwaam is in het reinigen en controleren van het rookgasafvoerkanaal van een stooktoestel;
38° geschoolde vakman : persoon die vakbekwaam is in het onderhouden van een centraal stooktoestel, gevoed met vaste brandstof;
39° energieaudit : audit uitgevoerd conform het besluit van de Vlaamse Regering van 11 januari 2008 houdende de invoering van het energieprestatiecertificaat residentiële gebouwen bij verkoop en verhuur en de uitvoering van de energieaudit;
40° gebouw : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;
41° nominaal vermogen : het maximale verwarmingsvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald.
42° niet-premix-brander: een brander waarbij maar een deel van de verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
43° premix-brander: een brander waarbij alle verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
44° ketel met ventilatorbrander: een ketel met brander die los van de verwarmingsketel verkocht mag worden, waarbij de verbrandingslucht wordt aangevoerd met behulp van een ventilator. De ketel beantwoordt aan de norm EN 676 voor gasvormige brandstoffen en aan de norm EN 267 voor vloeibare brandstoffen;
45° toestel type B1: toestel type B uitgerust met een valwindafleider/trekonderbreker, dat zijn verbrandingslucht haalt uit het lokaal waar het geplaatst is en dat aangesloten dient te worden op een leiding voor de afvoer voor verbrandingsgassen met natuurlijke trek.
.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-106972f6665d7c325021f19f (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
ART. 2. (vanaf 2024-07-01 tot 2026-12-10)
Voor de toepassing van dit besluit wordt verstaan onder :
1° de minister : de Vlaamse minister, bevoegd voor het leefmilieu;
2° ...;
3° titel I van het Vlarem : het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning;
4° titel II van het Vlarem : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° de toezichthouder : de toezichthouder, vermeld in het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging;
6° stooktoestel : technisch toestel waarin vaste, vloeibare of gasvormige brandstof verbrand wordt om de gegenereerde warmte te gebruiken voor ruimteverwarming en optioneel voor de aanmaak van warm verbruikswater;
7° stooktoestel aangesloten als type B (open stooktoestel): een stooktoestel aangesloten op een rookgasafvoerkanaal, waarbij de verbrandingslucht ontnomen wordt uit het stooklokaal;
8° stooktoestel aangesloten als type C (gesloten stooktoestel): een stooktoestel, waarvan de verbrandingskamer gesloten is ten opzichte van het stooklokaal. De leidingen voor de aanvoer van de verbrandingslucht en de afvoer van de rookgassen en het eindstuk vormen een geheel met het toestel;
9° centraal stooktoestel : een stooktoestel met een centrale stookketel, en, optioneel, een aparte brander, waarbij de gegenereerde warmte via een geleid en gekanaliseerd transportsysteem gedistribueerd wordt naar meerdere, afzonderlijke ruimten waar deze warmte aangewend wordt om het binnenklimaat van de betreffende ruimte te conditioneren en, optioneel, naar een voorziening voor de productie van warm verbruikswater;
10° nieuw centraal stooktoestel : een centraal stooktoestel dat na de inwerkingtreding van dit besluit een van onderstaande handelingen heeft ondergaan :
a) het stooktoestel werd voor het eerst in gebruik genomen;
b) de ketel of brander van het stooktoestel werd vervangen;
c) het stooktoestel werd verbouwd;
d) het stooktoestel werd verplaatst.
11° bestaand centraal stooktoestel : een centraal stooktoestel dat niet beantwoordt aan de definitie van een nieuw centraal stooktoestel;
12° gasvormige brandstof : elke brandstof die bij een temperatuur van 15 °C onder een druk van 1 bar (0,1 MPa) in een gasvormige toestand verkeert;
13° gastoestel : een centraal stooktoestel, gevoed met gasvormige brandstof;
14° categorie : categorie waartoe een gastoestel behoort naargelang de gebruikte gasvormige brandstof en de technologische kenmerken, overeenkomstig de Europese norm EN 437 en addendum 1 - 1993;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e4b98a74258fdbd527757179 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
15° ...
16° ...
17° ...
18° rookgasafvoerkanaal : constructie, bedoeld voor het afvoeren van de rookgassen;
19° stooklokaal : het lokaal waarin het stooktoestel zich bevindt;
20° bouwjaar : Het bouwjaar van het toestel, bepaald uit de informatie vermeld op de kenplaat van de ketel of brander. Indien geen kenplaat aanwezig is of indien de kenplaat onleesbaar is, dan wordt het bouwjaar van het toestel afgeleid uit de factuur van plaatsing, uit het keuringsrapport of uit de technische documentatie van de ketel. Indien het bouwjaar van de ketel verschilt van het bouwjaar van de brander, wordt het bouwjaar van het stooktoestel gelijkgesteld aan het bouwjaar van de ketel;
21° rookgassen (of verbrandingsproducten) : de gasvormige uitstoot van een stooktoestel als resultaat van de verbranding, met daarin vaste, vloeibare en gasvormige emissies;
22° controleproeven omtrent de goede werking : de controleproeven, beschreven in bijlage I bij dit besluit;
23° rookindex : maat voor de zwarting van de rookgassen van een stooktoestel, gevoed met vloeibare brandstof; het getal dat met de rookindexpomp wordt gemeten tijdens de controleproeven omtrent de goede staat van werking;
24° verbrandingsrendement : het verbrandingsrendement, berekend volgens de formule van Siegert;
25° code van goede praktijk : een geheel van geschreven en publiek toegankelijke regels over de bouw, de plaatsing, de aansluiting, het gebruik en het onderhoud van stooktoestellen, met inbegrip van de
toepasselijke productnormen en de algemeen aanvaarde regels van goed vakmanschap bij de beroepscategorieën in kwestie. Als code van goede praktijk gelden in elk geval :
a) de toepasselijke bepalingen in Belgische wetten en koninklijke besluiten, en in Vlaamse decreten en besluiten;
b) de bij het Belgisch Instituut voor Normalisatie geregistreerde toepasselijke normen;
c) de toepasselijke Europese normen;
d) de regels, uitgegeven door de beroepsfederaties van de fabrikanten en distributeurs van stooktoestellen.
Bij tegenstrijdigheden is de opgegeven volgorde bepalend;
26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;
27° erkend opleidingscentrum vloeibare brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof;
28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e0a0c67c4c5a4da5de35f8ea (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
29° erkend opleidingscentrum gasvormige brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof;
30° ...;
31° ...;
32° reinigingsattest: het attest dat opgemaakt wordt na het beëindigen van de reinigingsbeurt van het centrale stooktoestel of het rookgasafvoerkanaal;
33° verbrandingsattest: het attest dat opgemaakt wordt na de verbrandingscontrole van het centrale stooktoestel;
34° keuringsrapport: het rapport dat opgemaakt wordt na de keuring voor de eerste ingebruikname van het centrale stooktoestel;
35° ...;
36° ...;
37° schoorsteenveger : persoon, die vakbekwaam is in het reinigen en controleren van het rookgasafvoerkanaal van een stooktoestel;
38° geschoolde vakman : persoon die vakbekwaam is in het onderhouden van een centraal stooktoestel, gevoed met vaste brandstof;
39° energieaudit : audit uitgevoerd conform het besluit van de Vlaamse Regering van 11 januari 2008 houdende de invoering van het energieprestatiecertificaat residentiële gebouwen bij verkoop en verhuur en de uitvoering van de energieaudit;
40° gebouw : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;
41° nominaal vermogen : het maximale verwarmingsvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald.
42° niet-premix-brander: een brander waarbij maar een deel van de verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
43° premix-brander: een brander waarbij alle verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
44° ketel met ventilatorbrander: een ketel met brander die los van de verwarmingsketel verkocht mag worden, waarbij de verbrandingslucht wordt aangevoerd met behulp van een ventilator. De ketel beantwoordt aan de norm EN 676 voor gasvormige brandstoffen en aan de norm EN 267 voor vloeibare brandstoffen;
45° toestel type B1: toestel type B uitgerust met een valwindafleider/trekonderbreker, dat zijn verbrandingslucht haalt uit het lokaal waar het geplaatst is en dat aangesloten dient te worden op een leiding voor de afvoer voor verbrandingsgassen met natuurlijke trek.
.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e3dc7606d4a56c4e966936e9 (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
ART. 9. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-e037c76115c398a01b18c8e1 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 15. (vanaf 2022-11-26)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid inzake gasvormige brandstof, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, c), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het examen, vermeld in artikel 43/1, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 40, eerste lid, 3°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, c);
3° ...
```

### flemish-vlarel-2010 p-21e809de639142ac5015ab75 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 17. (vanaf 2022-11-26)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een stookolietechnicus als vermeld in artikel 6, 2°, d) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, e), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/3, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 40, eerste lid, 3°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, e) ;
3° ...
```

### flemish-vlarel-2010 p-9d664c85229c7e0f3cec31bc (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART 17/1. (vanaf 2022-11-26)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een koeltechnicus als vermeld in artikel 6, 2°, e) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), nadat de persoon geslaagd is voor het examen, vermeld in artikel 43/6, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, legt de koeltechnicus een bewijs voor dat hij geslaagd is voor het actualisatie-examen in een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), of voor een gelijkwaardig examen als vermeld in artikel 40/1, 4°;
3° ...
```

### flemish-vlarel-2010 p-45e8a7f3f8ff9be486288012 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 1. Personen die houder zijn van een titel die krachtens artikel 31 gelijkwaardig is bevonden aan een erkenning als vermeld in artikel 6, zijn voor die laatste erkenning van rechtswege erkend.
De erkenning gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-dc930ebbf9c2aa058e2e4f90 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. De volgende personen zijn van rechtswege erkend als :
1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;
2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;
3°...;
4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;
5° milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit, vermeld in artikel 6, 3°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 19.
6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1.
7° koeltechnicus als vermeld in artikel 6, 2°, e) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
9° technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/3;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;
10° technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/4;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;
11° technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
```

### flemish-vlarel-2010 p-526068b0af03f07f67f4407e (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/5;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 307/2008 een geldig certificaat hebben behaald;
12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
a) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;
b) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
14° keuringsinstelling als vermeld in artikel 6, 8° : de instellingen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/6;
15° milieucoördinator als vermeld in artikel 6, 3°, a), van dit besluit: de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 18 van dit besluit.
De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning.
De erkenning, vermeld in het eerste lid, 14°, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de afdeling, bevoegd voor milieuvergunningen, en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon, vermeld in het eerste lid, 15°, legt zijn getuigschrift van aanvullende vorming voor milieucoördinatoren van het eerste, het tweede of overgangsniveau voor aan de bevoegde afdeling, bij melding van het gebruik van de erkenning.
```

### flemish-vlarel-2010 p-91228dfe74eae1f76ecdf5db (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. de bevoegde afdeling kan de keuringen, vermeld in artikel 39/1, eerste lid, 2°, of de keuringsverslagen, vermeld in artikel 39/1, eerste lid, 3°, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle keuringsverslagen die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-1c57a4c977ef2c4e79620047 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§3. de bevoegde afdeling kan een stookolietank die door een erkende stookolietechnicus gecontroleerd, onderhouden of buiten gebruik gesteld is als vermeld in afdeling 5.17.2, 5.17.3, 6.5.4 en 6.5.5 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-51b97d46d0a78c39a0e3e32e (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 4. de bevoegde afdeling kan een koelinstallatie, een warmtepomp of een koeleenheid op koelwagens en koelaanhangwagens die door een erkende koeltechnicus of een erkend koeltechnisch bedrijf geïnstalleerd, onderhouden, gerepareerd of buiten dienst gesteld werd, die door een erkende koeltechnicus gecontroleerd werd op lekkage of waaruit gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden teruggewonnen door een erkende koeltechnicus als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling. Bovendien kan de bevoegde afdeling het gebruik van de erkenning als koeltechnicus of als koeltechnisch bedrijf onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-5a6c960a6f4e6edeb1109b85 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 1. Personen die houder zijn van een titel die krachtens artikel 31 gelijkwaardig is bevonden aan een erkenning als vermeld in artikel 6, zijn voor die laatste erkenning van rechtswege erkend.
De erkenning gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-e4bd613e027208511758215f (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. De volgende personen zijn van rechtswege erkend als :
1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;
2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;
3°...;
4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;
5° ...
6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1.
7° koeltechnicus als vermeld in artikel 6, 2°, e) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
9° technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/3;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;
10° technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/4;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;
11° technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
```

### flemish-vlarel-2010 p-4e9e00198ad5a2a7f8c7170b (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/5;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 307/2008 een geldig certificaat hebben behaald;
12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
a) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;
b) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
14° keuringsinstelling als vermeld in artikel 6, 8° : de instellingen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/6;
15° ...
De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning.
De erkenning, vermeld in het eerste lid, 14°, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de afdeling, bevoegd voor milieuvergunningen, en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-3055dffbba9b9d5451d8814c (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-f3fa961199e40ec881d162ff (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-43c656f01510132aba3e3a4d (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART 38. (vanaf 2025-03-02)
De erkende MER-deskundige, vermeld in artikel 6, 1°, d) :
1° beschikt over de nodige software voor het voorspellen van effecten van plannen en projecten op mens en milieu en kan die hanteren en de resultaten ervan correct interpreteren;
2° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
3° blijft op de hoogte van de recentste ontwikkelingen en wetgeving over de discipline waarvoor hij erkend is, door jaarlijks acht bijscholingspunten te verzamelen als vermeld in bijlage 26, die bij dit besluit is gevoegd;
4° mag zijn erkenning niet gebruiken als :
a) hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
b) de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
c) hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
d) er financiële banden zijn tussen hem en de opdrachtgever;
e) hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.
```

### flemish-vlarel-2010 p-55aeb75fec277ebf43872f2b (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 41. (vanaf 2027-01-01)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-a91363141e678620db90fb57 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
- het afzuigen van het stof onder de band;
- het omdraaien van de band na het keerpunt;
- het plaatsen van een zelfreinigende opvanggoot onder de terugkerende band;
4° voor storttrechters :
a. de operator laat de grijper zo laag mogelijk zakken in de storttrechter voor hij die opent;
b. om de valhoogte van het goed te minimaliseren, wordt altijd gewerkt met bijna volledig gevulde storttrechters. Daarbij wordt rekening gehouden met de afzuigpunten als er een afzuiging wordt gebruikt;
c. de volgende vullingsgraden zijn richtinggevend om het overladen van de storttrechter te voorkomen :
- SC1 : 75 %;
- SC2 : 85 %;
- SC3 : 95 %;
5° voor stortgoten, vulbuizen, vulpijpen en transportbanden :
a. het uiteinde van de buis of pijp laat men zakken tot onder de wanden van de laadeenheid;
b. het uiteinde van de buis of de pijp wordt zo laag mogelijk tegen de laadeenheid gebracht en indien mogelijk tot in het reeds gestorte goed;
6° voor het laden en lossen van vrachtwagens en treinwagons :
a. de laad- en losactiviteiten van stuivende stoffen vinden plaats in een behuizing als dat niet leidt tot bijkomende transportbewegingen. Voor stoffen van stuifcategorie SC1 en SC2 wordt die behuizing zoveel mogelijk afgesloten. Als alternatief kan de belading gebeuren onder continue verneveling van water;
b. het overladen van de laadbak wordt vermeden;
7° voor het verkeer op het bedrijfsterrein :
a. het aantal verkeersactiviteiten op het terrein wordt beperkt;
b. het transport op het terrein vindt zo mogelijk continu mechanisch of pneumatisch plaats;
c. er wordt maximaal gebruik gemaakt van vaste routes op verharde wegen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-490876bbb803797d1105ec47 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6.5.6.3. (vanaf 2013-05-03)
De erkende stookolietechnicus is een natuurlijke persoon, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
Alleen de technici die krachtens de bepalingen van dit reglement zijn erkend, mogen de benaming « stookolietechnicus, in het bezit van het certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks » voeren en de taken uitvoeren die door dit reglement aan hen worden toegewezen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f42e30ce60c7f9c4057807f8 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6.5.6.4. (vanaf 2013-05-03)
De inrichtingen die de opleiding aanbieden, worden erkend als opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, volgens het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
Alleen de inrichtingen die krachtens de bepalingen van dit reglement zijn erkend, mogen de benaming « erkende inrichting voor het organiseren van de opleiding en het afleveren van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks » dragen en de taken uitvoeren die door dit reglement aan hen worden toegewezen.
```


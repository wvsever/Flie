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
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 }
]
```

## lk-380869e8-7604-4f99-88ca-de90b0932d39

- inputSha256: `6e6a84083b5d7da33ace37c9a38b4c5e717501bf8b40642494373f488fcce358`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3b2c95046670002285af0e04 (context), flemish-energy-decree-2009/p-a5f6bb7c19b6c336645e7c0b (cited), flemish-energy-decree-2009/p-78bd27882ef3bd0999971848 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-380869e8-7604-4f99-88ca-de90b0932d39","kind":"reference","title":"Delegated public-utility rights for lines and equipment on private property","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren."}],"actor":{"text":"Flemish Government and network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Government may determine public-utility cases and conditions for laying lines on undeveloped private land or placing distribution equipment on private property; operator then has the specified installation, supervision, maintenance and repair rights.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Relevant government public-utility determination and conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 4.1.23 §§3 and 3/1. Distinguish the two property categories; verify applicable decision and land rights.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69

- inputSha256: `ec24e2750bc4c4e27301e36213591906e4e23b53ebec2defca4d4af5eb407997`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c867e7873f042048fe7b4aaa (context), flemish-energy-decree-2009/p-4401169bac2bcbdf9ef1d677 (cited), flemish-energy-decree-2009/p-0685277ae76d36fe52e451f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69","kind":"reference","title":"Data subject control over meter personal data","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4401169bac2bcbdf9ef1d677","versionId":"1375229","versionStart":"2019-06-21","quote":"De betrokkene behoudt de zeggenschap over zijn persoonsgegevens uit de digitale meter, de elektronische meter en de analoge meter conform de diverse rechten en plichten voorzien door de wetgever, tenzij op basis van de gevallen en onder de voorwaarden en waarborgen, bepaald door of krachtens wet of decreet."}],"actor":{"text":"Data subject","evidenceIds":["e1"]},"action":{"text":"Retains control over personal data from digital, electronic and analogue meters in accordance with statutory rights and duties.","evidenceIds":["e1"]},"exceptions":[{"text":"Cases, conditions and safeguards provided by or under law or decree.","evidenceIds":["e1"]}],"limitations":["Article 4.1.22/4. Not a declaration of absolute ownership or consent as sole lawful basis.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-5047a878-bea0-4798-b485-61fed7cef489

- inputSha256: `14bf41779ab78af55871092b6e6d9474c797b3c7512cecdb4eaef49421cebe57`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d66bafffb7190909ca0425c (context), flemish-energy-decree-2009/p-ae08539b4afa946bf68373d8 (cited), flemish-energy-decree-2009/p-2810816b518b890a08cd77e2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5047a878-bea0-4798-b485-61fed7cef489","kind":"financial","title":"Energy support enterprise ceilings and eligible investment basis","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ae08539b4afa946bf68373d8","versionId":"1278026","versionStart":"2015-12-10","quote":"§ 2. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan kleine of middelgrote ondernemingen, kunnen maximaal 50 % van de in aanmerking komende kosten bedragen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ae08539b4afa946bf68373d8","versionId":"1278026","versionStart":"2015-12-10","quote":"Als de onderneming een grote onderneming is, kunnen die tegemoetkomingen maximaal 40 % van de in aanmerking komende kosten bedragen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ae08539b4afa946bf68373d8","versionId":"1278026","versionStart":"2015-12-10","quote":"De Vlaamse Regering past die maximumpercentages aan overeenkomstig de percentages die opgenomen zijn in de Europese kaderregeling inzake staatssteun ten behoeve van het milieu."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ae08539b4afa946bf68373d8","versionId":"1278026","versionStart":"2015-12-10","quote":"Alleen de extra investeringen die noodzakelijk zijn voor het verwezenlijken van de milieudoeleinden worden in aanmerking genomen, exclusief de voordelen van een eventuele capaciteitsverhoging, de kostenbesparingen gedurende de eerste vijf jaar van de gebruiksduur van de investeringen en de extra bijproducten gedurende diezelfde periode. Gestrande kosten komen niet in aanmerking."}],"actor":{"text":"Grant-awarding authority and Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Apply the stated SME and large-enterprise support ceilings, adjusted by the Flemish Government in accordance with European environmental state-aid framework rates; count only necessary additional environmental investments.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Support under title VIII granted to enterprises.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Exclude benefits of capacity increases, cost savings and additional by-products during the first five years of investment use, and stranded costs.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Archived ceilings: SME 50%, large enterprise 40% of eligible costs, subject to adjustment.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 8.7.2 §2. Verify actual applicable state-aid regime, amended percentages, programme rules and calculation methodology; do not use these numbers as current grant rates.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-51db0f17-2309-465c-884e-bc68af2c4c67

- inputSha256: `755911aca9166ea30268d6eb9a3f65f1ead031d5116ef33ad5cc637affc4cce6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6013fb08782c53bab94bd319 (context), flemish-energy-decree-2009/p-3438f2c8ae1829df234f740a (cited), flemish-energy-decree-2009/p-61e16781b0dd0f7eda93262e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51db0f17-2309-465c-884e-bc68af2c4c67","kind":"deadline","title":"Direct line crossing own-site boundary: regulator decision period","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3438f2c8ae1829df234f740a","versionId":"1507375","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen nadat hij een aanvraag heeft ontvangen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3438f2c8ae1829df234f740a","versionId":"1507375","versionStart":"2025-01-01","quote":"Deze adviestermijn bedraagt vijftien dagen."}],"actor":{"text":"Flemish Utilities Regulator and consulted network operator","evidenceIds":["e1","e2"]},"action":{"text":"Decide on the cross-boundary direct line or pipe authorisation and obtain network operator advice.","evidenceIds":["e1","e2"]},"timing":[{"text":"Decision period 60 days after receipt of application; advisory period 15 days.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.5.1 §2: other procedural provisions, possible interruption and relevant application facts need checking.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8

- inputSha256: `1f07a880d101b73b66d3503fc27cfa9190fe50cc3e22681f22c380177e3e6f8c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-294f421eeadaef2f1c814406 (context), flemish-energy-decree-2009/p-1d66bafffb7190909ca0425c (cited), flemish-energy-decree-2009/p-ae08539b4afa946bf68373d8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8","kind":"financial","title":"Energy support maximum for individuals and noncommercial entities","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1d66bafffb7190909ca0425c","versionId":"1278026","versionStart":"2015-12-10","quote":"§ 1. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan natuurlijke personen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen, kunnen maximaal 100 % van de in aanmerking komende kosten bedragen."}],"actor":{"text":"Grant-awarding authority under title VIII","evidenceIds":["e1"]},"action":{"text":"Limit support granted to natural persons, noncommercial institutions and public-law legal persons to the maximum proportion of eligible costs.","evidenceIds":["e1"]},"conditions":[{"text":"Support awarded under this title.","evidenceIds":["e1"]}],"quantities":[{"text":"Maximum 100% of eligible costs.","evidenceIds":["e1"]}],"limitations":["Article 8.7.2 §1. Ceiling, not entitlement; verify programme-specific rates and conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8f8b239e-6380-4b51-bd41-073244630f61

- inputSha256: `7274b13fbb99728962ba6656e5f769e8c45fb6777556c676e4950ffc4972ce96`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8602650a37c0bfd62c5d6480 (context), flemish-energy-decree-2009/p-0646adc542ed9ee05ad71865 (cited), flemish-energy-decree-2009/p-a24546719eb4616f617c6803 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f8b239e-6380-4b51-bd41-073244630f61","kind":"reference","title":"Delegated loans for home energy efficiency and quality","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"§1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"1° via energiehuizen leningen aan eigenaars of aan eindafnemers te verstrekken voor de financiering van investeringen in privéwoningen die dienen als hoofdverblijfplaats, of voor de financiering van investeringen aan de gemene delen van het gebouw waartoe een privéwoning waarvan ze eigenaar zijn, behoort;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"2° het rechtstreeks verstrekken van deze leningen aan eindafnemers."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"May provide loans via energy houses for eligible investments in primary private residences or common parts of buildings containing owned private dwellings, or directly to end consumers; may set loan modalities, application procedure and conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Eligible investment in rational energy use or housing quality; exact applicant categories and conditions to be verified.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 8.2.2 §1. Potential EPC, minimum energy performance and housing-quality requirements are delegated conditions, not universal eligibility guarantees.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9aac156d-bae7-4a74-970a-bd61a285b1eb

- inputSha256: `482cfc2426b856f111bf9631379f55acff4093a9775898eee74bf8af3648ca2b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-364617f75ab4cddb0d404bbf (context), flemish-energy-decree-2009/p-b4defe7d5b5c1b4072f362bf (cited), flemish-energy-decree-2009/p-344b351dd1802cdfd3e1980d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9aac156d-bae7-4a74-970a-bd61a285b1eb","kind":"reference","title":"Energy fraud findings and objections","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"De Vlaamse Regering wijst binnen de grenzen en onder de voorwaarden die ze bepaalt, de personeelsleden van de netbeheerders of de werkmaatschappij aan om energiefraude te detecteren en vast te stellen door middel van zintuiglijke waarneming of door gebruik te maken van meetgegevens in een verslag van vaststelling."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de vorm en de inhoud van het verslag van vaststelling en de voorwaarden waaronder dit ter kennis wordt gebracht aan de betrokkene. De Vlaamse Regering bepaalt de voorwaarden waaronder een betrokkene bezwaar kan maken tegen de in het verslag vermelde feiten."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"Wanneer het verslag van vaststelling betrekking heeft op een van de feiten, vermeld in artikel 13.4.11, 1° tot en met 4°, dan maakt de netbeheerder dit definitieve verslag over aan het VEKA."}],"actor":{"text":"Designated network operator or operating-company personnel; network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Detect and record energy fraud using observations or metering data in a findings report; transfer final report to VEKA for referenced offences.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Designation within Government-set limits; report concerns article 13.4.11 points 1–4 for transfer.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 13.1.7. Government may specify report form and notification; determines objection conditions. Verify offence definitions and procedure.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-3b2c95046670002285af0e04 (context by lk-380869e8-7604-4f99-88ca-de90b0932d39)

```text
§ 2. In afwijking van paragraaf 1, 3° en 4°, kan de netbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen, als om veiligheidsredenen het recht, vermeld in paragraaf 1, eerste lid, 3° en 4°, niet volstaat.
```

### flemish-energy-decree-2009 p-a5f6bb7c19b6c336645e7c0b (cited by lk-380869e8-7604-4f99-88ca-de90b0932d39)

```text
§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren.
De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren.
De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:
1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;
2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;
3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
```

### flemish-energy-decree-2009 p-78bd27882ef3bd0999971848 (context by lk-380869e8-7604-4f99-88ca-de90b0932d39)

```text
§ 4. De aangelegde installaties, kabels, lijnen, leidingen en de bijbehorende uitrustingen blijven eigendom van de netbeheerder. Hij is ertoe gemachtigd alle nodige instandhoudingswerken daarvoor uit te voeren.
```

### flemish-energy-decree-2009 p-c867e7873f042048fe7b4aaa (context by lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69)

```text
Onverminderd de toepassing van artikel 82 van de algemene verordening gegevensbescherming is de netbeheerder aan de betrokkene vergoeding verschuldigd van de schade die de betrokkene lijdt als gevolg van een inbreuk in verband met de persoonsgegevens die de netbeheerder beheert, valideert en bewaart. De betrokkene dient hiervoor enkel de schade en het oorzakelijk verband tussen de inbreuk en de schade te bewijzen.
De netbeheerder wordt in de rechten van de betrokkene gesteld ten opzichte van de veroorzaker van de inbreuk, voor de vergoeding die hij heeft betaald met toepassing van dit artikel.
```

### flemish-energy-decree-2009 p-4401169bac2bcbdf9ef1d677 (cited by lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69)

```text
De betrokkene behoudt de zeggenschap over zijn persoonsgegevens uit de digitale meter, de elektronische meter en de analoge meter conform de diverse rechten en plichten voorzien door de wetgever, tenzij op basis van de gevallen en onder de voorwaarden en waarborgen, bepaald door of krachtens wet of decreet.
```

### flemish-energy-decree-2009 p-0685277ae76d36fe52e451f7 (context by lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69)

```text
De netbeheerder of zijn werkmaatschappij beheert, verwerkt, beveiligt en bewaart de technische, relationele en meetgegevens met betrekking tot de toegangspunten tot zijn net, met het oog op de uitvoering van de taken inzake databeheer die hem worden opgelegd in artikel 4.1.8/2.
De netbeheerder of zijn werkmaatschappij beheert, verwerkt, beveiligt en bewaart de technische, relationele en meetgegevens met betrekking tot de toegangspunten tot zijn net, met het oog op de uitvoering van de taken als beheerder van het distributienet en het plaatselijk vervoernet van elektriciteit, die hem worden opgelegd in de artikelen 4.1.6 en 4.1.22, eerste lid, 2° en 4°.
De technische gegevens, de relationele gegevens en de meetgegevens, vermeld in het eerste en tweede lid, kunnen ook persoonsgegevens zijn.
Voor de verwerkingen van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste, tweede en derde lid, is de netbeheerder de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De personeelsleden van de netbeheerder die zijn aangesteld als functionaris voor gegevensbescherming ontvangen bij de uitvoering van de aan hen of hun werkmaatschappij in het kader van de algemene verordening gegevensbescherming opgelegde verplichtingen geen directe instructies van de raad van bestuur van de netbeheerder, de Vlaamse overheid of van de publieke of particuliere rechtspersonen, vermeld in artikelen 4.1.22/7 tot en met 4.1.22/12.
```

### flemish-energy-decree-2009 p-1d66bafffb7190909ca0425c (cited by lk-5047a878-bea0-4798-b485-61fed7cef489, lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8)

```text
§ 1. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan natuurlijke personen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen, kunnen maximaal 100 % van de in aanmerking komende kosten bedragen.
```

### flemish-energy-decree-2009 p-ae08539b4afa946bf68373d8 (cited by lk-5047a878-bea0-4798-b485-61fed7cef489, lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8)

```text
§ 2. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan kleine of middelgrote ondernemingen, kunnen maximaal 50 % van de in aanmerking komende kosten bedragen.
Als de onderneming een grote onderneming is, kunnen die tegemoetkomingen maximaal 40 % van de in aanmerking komende kosten bedragen.
De Vlaamse Regering past die maximumpercentages aan overeenkomstig de percentages die opgenomen zijn in de Europese kaderregeling inzake staatssteun ten behoeve van het milieu.
Alleen de extra investeringen die noodzakelijk zijn voor het verwezenlijken van de milieudoeleinden worden in aanmerking genomen, exclusief de voordelen van een eventuele capaciteitsverhoging, de kostenbesparingen gedurende de eerste vijf jaar van de gebruiksduur van de investeringen en de extra bijproducten gedurende diezelfde periode. Gestrande kosten komen niet in aanmerking.
```

### flemish-energy-decree-2009 p-2810816b518b890a08cd77e2 (context by lk-5047a878-bea0-4798-b485-61fed7cef489)

```text
Internationale organisaties en Europese instellingen die op basis van een zetelakkoord of een verdrag in België van belastingen op hun officieel gebruik zijn vrijgesteld, en die in de loop van het heffingsjaar volgens het toegangsregister titularis waren van een afnamepunt als vermeld in artikel 14.1.1, worden vrijgesteld van de heffing, vermeld in deze titel.
De organisaties en instellingen, vermeld in het eerste lid, kunnen bij de toegangshouder van het afnamepunt de terugbetaling vragen van de bij hen, conform artikel 14.2.2, § 1, door de toegangshouder van het afnamepunt geïnde bedragen. Indien die toegangshouder dat bedrag op basis van de procedure, vermeld in artikel 14.2.2, § 2, al ten gunste van het Energiefonds heeft doorgestort, dan wordt het verschil door hem in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de procedure voor de teruggave of verrekening, vermeld in het tweede lid.
```

### flemish-energy-decree-2009 p-6013fb08782c53bab94bd319 (context by lk-51db0f17-2309-465c-884e-bc68af2c4c67)

```text
§ 1. De aanleg en het beheer van een directe lijn of een directe leiding die de grenzen van de eigen site niet overschrijdt om elektriciteit of aardgas te leveren, is altijd toegelaten.
De beheerder van de directe lijn of directe leiding, vermeld in het eerste lid, meldt elektronisch binnen de dertig dagen volgende op de ingebruikname dat die directe lijn of directe leiding in gebruik werd genomen en de ligging ervan:
1° aan de Vlaamse Nutsregulator wanneer het eilandwerking betreft. De Vlaamse Nutsregulator stelt daarvoor een meldingsformulier ter beschikking op zijn website;
2° aan de netbeheerder op wiens net de afnemer van die directe lijn is aangesloten. De netbeheerder stelt daarvoor een meldingsformulier ter beschikking op zijn website. De netbeheerder stelt de ontvangen gegevens op eerste vraag ter beschikking aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-3438f2c8ae1829df234f740a (cited by lk-51db0f17-2309-465c-884e-bc68af2c4c67)

```text
§ 2. De aanleg en het beheer van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt om elektriciteit of aardgas te leveren, is alleen toegestaan na een voorafgaande toelating van de Vlaamse Nutsregulator. De Vlaamse Nutsregulator stelt daarvoor een aanvraagformulier ter beschikking op zijn website. De Vlaamse Regering kan voorwaarden vastleggen waaraan een directe lijn of directe leiding die de grenzen van de eigen site overschrijdt moet voldoen om te worden toegelaten.
De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen nadat hij een aanvraag heeft ontvangen. De Vlaamse Nutsregulator wint in het kader van een aanvraag tot het verkrijgen van de toelating het advies in van de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding gelegen is. Deze adviestermijn bedraagt vijftien dagen.
De Vlaamse Nutsregulator kan een aanvraag als vermeld in het eerste lid alleen weigeren in een van de hierna volgende gevallen:
1° de installaties die achter verschillende toegangspunten liggen worden met elkaar verbonden;
2° de rechten van afnemers worden niet gewaarborgd;
3° er is niet voldaan aan de voorwaarden, vermeld in het eerste lid, die de Vlaamse Regering vastgesteld heeft;
4° de veiligheid van het net van de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding is gelegen, komt aantoonbaar in het gedrang.
Onverminderd het derde lid houdt de Vlaamse Nutsregulator bij het beoordelen van een aanvraag als vermeld in het eerste lid met betrekking tot bestaande productie-installaties die voor 1 januari 2019 reeds zijn aangesloten op een net en die vanaf 1 januari 2019 hun aansluiting willen wijzigen om een directe lijn of directe leiding aan te leggen, bijkomend rekening met de risico's inzake inefficiëntie en de impact op de distributienettarieven.
De Vlaamse Nutsregulator brengt de aanvrager van de toelating en de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding gelegen is, op de hoogte van zijn beslissing.
De Vlaamse Nutsregulator publiceert op zijn website een actuele lijst van de directe lijnen en de directe leidingen, waarvoor conform deze paragraaf een toelating is verleend, alsook van de beheerders van die directe lijnen en directe leidingen.
De beslissing tot toelating van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt, vervalt, bij gebrek aan indienststelling, van rechtswege vijf jaar na datum van de beslissing tot toelating.
De Vlaamse Nutsregulator heft de beslissing op tot toelating van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt, in de volgende gevallen:
1° in een van de gevallen, vermeld in het derde lid;
2° als de directe lijn of directe leiding de grenzen van de eigen site niet meer overschrijdt;
3° bij buitendienststelling van de directe lijn of directe leiding.
In afwijking van het eerste lid is een directe lijn of directe leiding die voorheen is toegelaten, maar waarvan de beslissing tot toelating conform het achtste lid, 2°, is opgeheven, en die, zonder enige andere wijziging te hebben ondergaan, opnieuw de grenzen van de eigen site overschrijdt, van rechtswege toegelaten.
```

### flemish-energy-decree-2009 p-61e16781b0dd0f7eda93262e (context by lk-51db0f17-2309-465c-884e-bc68af2c4c67)

```text
§ 3. Als de aanleg van een directe lijn of een directe leiding de eigen site overschrijdt en als het openbaar domein of een gemeenteweg daarbij wordt doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De beheerder van de directe lijn of de directe leiding kan de procedure pas starten als hij de toelating van de Vlaamse Nutsregulator, vermeld in paragraaf 2, gekregen heeft.
```

### flemish-energy-decree-2009 p-294f421eeadaef2f1c814406 (context by lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8)

```text
Behoudens de gevallen, vermeld in artikel 6.1.2, heeft iedere huishoudelijke afnemer recht op een ononderbroken toevoer van elektriciteit en aardgas.
De kosten voor de levering van elektriciteit en aardgas komen steeds ten laste van de huishoudelijke afnemer.
```

### flemish-energy-decree-2009 p-8602650a37c0bfd62c5d6480 (context by lk-8f8b239e-6380-4b51-bd41-073244630f61)

```text
§4. Als het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daarvoor door hem is aangewezen, informatie als vermeld in paragraaf 1, 2 en 3, heeft bezorgd die door het VEKA is opgevraagd en die volgens de feiten die op dat moment bekend zijn, niet consistent of niet in overeenstemming is met de realiteit, en dat een correcte toepassing van de in paragraaf 1, 2 en 3 vermelde bepalingen van dit decreet in de weg staat, zon- der dat daarvoor onterecht steun is toegekend, kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daarvoor door hem is aangewezen, een administratieve geldboete opleggen. De administratieve geldboete is niet lager dan 500 euro en niet hoger dan 500.000 euro.
```

### flemish-energy-decree-2009 p-0646adc542ed9ee05ad71865 (cited by lk-8f8b239e-6380-4b51-bd41-073244630f61)

```text
§1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan eigenaars of aan eindafnemers te verstrekken voor de financiering van investeringen in privéwoningen die dienen als hoofdverblijfplaats, of voor de financiering van investeringen aan de gemene delen van het gebouw waartoe een privéwoning waarvan ze eigenaar zijn, behoort;
2° het rechtstreeks verstrekken van deze leningen aan eindafnemers.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-a24546719eb4616f617c6803 (context by lk-8f8b239e-6380-4b51-bd41-073244630f61)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-364617f75ab4cddb0d404bbf (context by lk-9aac156d-bae7-4a74-970a-bd61a285b1eb)

```text
De Vlaamse Regering kan verplichtingen opleggen aan de overheidsdiensten en instellingen, die aan een groot aantal personen overheidsdiensten verstrekken en die derhalve vaak door het grote publiek bezocht worden, om het VEKA accurate, volledige en consistente mededeling te doen betreffende de uitvoering van de verplichtingen, vermeld in artikel 11.2.1, § 2. De Vlaamse Regering bepaalt de rapporteringstermijn en -wijze van de te verstrekken gegevens.
```

### flemish-energy-decree-2009 p-b4defe7d5b5c1b4072f362bf (cited by lk-9aac156d-bae7-4a74-970a-bd61a285b1eb)

```text
De Vlaamse Regering wijst binnen de grenzen en onder de voorwaarden die ze bepaalt, de personeelsleden van de netbeheerders of de werkmaatschappij aan om energiefraude te detecteren en vast te stellen door middel van zintuiglijke waarneming of door gebruik te maken van meetgegevens in een verslag van vaststelling.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de vorm en de inhoud van het verslag van vaststelling en de voorwaarden waaronder dit ter kennis wordt gebracht aan de betrokkene. De Vlaamse Regering bepaalt de voorwaarden waaronder een betrokkene bezwaar kan maken tegen de in het verslag vermelde feiten.
Wanneer het verslag van vaststelling betrekking heeft op een van de feiten, vermeld in artikel 13.4.11, 1° tot en met 4°, dan maakt de netbeheerder dit definitieve verslag over aan het VEKA.
Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds.
Indien de bewoner niettegenstaande een verleende toestemming of machtiging als vermeld in het vierde lid, de toegang verhindert, dan wordt de toekenning van subsidie of andere steun in het kader van dit decreet stopgezet of teruggevorderd.
```

### flemish-energy-decree-2009 p-344b351dd1802cdfd3e1980d (context by lk-9aac156d-bae7-4a74-970a-bd61a285b1eb)

```text
§ 1. Bij niet-naleving van een actieverplichting, vastgelegd in artikel 7.6.1, kan het VEKA aan de brandstofleverancier een administratieve geldboete opleggen die niet lager mag zijn dan 1000 euro en niet hoger dan 1 % van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar.
```


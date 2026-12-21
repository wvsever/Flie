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
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 647d06f8abf2a82effbb0cd56002d45d0dbb03a8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 647d06f8abf2a82effbb0cd56002d45d0dbb03a8"
 }
]
```

## lk-0cf09d12-dd58-4d4d-a426-fa0d67248010

- inputSha256: `6969bb10bcc7a85bb80d3d212c71b9cf3593be3b12daa5e611a6e8c803d5050f`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-e5522f5806fd40bcf597620a (context), flemish-energy-ministerial-decision/p-f769ea18e0e9b6bf410e5858 (cited), flemish-energy-ministerial-decision/p-62726b0f7d7f5a94f9db1e6a (context), flemish-energy-decree-2010/p-7baaf2b6af4214a392e95e10 (context), flemish-energy-decree-2010/p-861e5094a466b0dcb66f7439 (cited), flemish-energy-decree-2010/p-50c960768fc6ef558498d9b7 (context), flemish-energy-decree-2009/p-158fb67c86e039bc42fb7c00 (context), flemish-energy-decree-2009/p-8bc2c9b2c1a2e315278cdd43 (cited), flemish-energy-decree-2009/p-f515228711689769dde7cf2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0cf09d12-dd58-4d4d-a426-fa0d67248010","kind":"exception","title":"Ministerial decree of 28 December 2018 on energy performance, art. 54 (version from 1 January 2019): agricultural buildings with low energy demand are exempt from the EPB requirements of the Energy Decree of 19 November 2010","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f769ea18e0e9b6bf410e5858","quote":"Artikel 54. ( 01/01/2019 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f769ea18e0e9b6bf410e5858","quote":"Landbouwgebouwen met lage energiebehoefte zijn vrijgesteld van de geldende EPB-eisen, vermeld in het Energiebesluit van 19 november 2010."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-861e5094a466b0dcb66f7439","versionId":"1483052","versionStart":"2023-09-07","quote":"Gebouwen van landbouwbedrijven met een lage energiebehoefte en gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt, met uitzondering van EPW- en EPN-eenheden, kunnen worden vrijgesteld van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"8° voor niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt;"}],"actor":{"text":"Builder (declarant) of an agricultural building with low energy demand; contractors building such sheds.","evidenceIds":["e2"]},"action":{"text":"The applicable EPB requirements do not apply to the building.","evidenceIds":["e2"]},"conditions":[{"text":"Context from the higher rules: the Energy Decree of 8 May 2009, art. 11.1.4, 8° (version from 9 April 2022) lets the Flemish Government exempt agricultural buildings not intended for habitation with a low energy demand; the Energy Order of 19 November 2010, art. 9.1.22/1 (version from 7 September 2023) says such buildings may be exempted from one or more EPB requirements, except EPW and EPN units.","evidenceIds":["e4","e5","e3"]}],"timing":[{"text":"Article version from 1 January 2019.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the ministerial decree of 28 December 2018 on energy performance (SHA-256 c6b1c52a…); linked annex files were not acquired. Article start dates are those shown in the archive; whether the version is still in force on 9 December 2026 was not verified.","Neither source defines 'landbouwgebouwen met lage energiebehoefte'. The enabling provisions are archived (flemish-energy-decree-2009 art. 11.1.4, 8°; flemish-energy-decree-2010 art. 9.1.22/1) and quoted as context: they limit the exemption to agricultural buildings not intended for habitation and, since 7 September 2023, exclude EPW and EPN units, whereas art. 54 itself is unqualified. Whether art. 54 still covers a building that is an EPW or EPN unit is not settled here.","Whether a given building qualifies is decided by the declarant, EPB reporter and authority, not by Flie.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-0d49028c-48ef-4efb-8499-abd8483ae572

- inputSha256: `82590615f451bf8aa0ac3292b9a3dcd7b6e69c0d0cbf60d5d5022494bd1f342e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ae682ffec70ff4ff862bf4ff (context), flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (cited), flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0d49028c-48ef-4efb-8499-abd8483ae572","kind":"reference","title":"Alternative EPB calculation for innovative building concepts","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e4ac82810b81b45132459c17","versionId":"1312297","versionStart":"2017-03-30","quote":"De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e4ac82810b81b45132459c17","versionId":"1312297","versionStart":"2017-03-30","quote":"De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2"]},"action":{"text":"Establish energy performance calculation methodology; may allow an alternative calculation for innovative building concepts or technologies and derogations from the declaration submission deadline.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Building uses innovative concepts or technologies for the optional alternative methodology.","evidenceIds":["e1","e2"]}],"limitations":["Article 11.1.5. This is delegated authority, not automatic permission; verify applicable calculation method and article 11.1.8 §1.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-0da39f7d-3653-4ba7-959d-b8ce663aee40

- inputSha256: `e4150517a816f45a1307b23935cf4f3c2004859e24ce376cdc7f0b3f2e959dff`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b80aa551566400ce8ca12b07 (context), flemish-energy-decree-2009/p-783d7ff74ce1d0e3fa8d37e7 (cited), flemish-energy-decree-2009/p-77a7f72d9891b16274ca3a61 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0da39f7d-3653-4ba7-959d-b8ce663aee40","kind":"financial","title":"Transmission-connected and island cogeneration support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-783d7ff74ce1d0e3fa8d37e7","versionId":"1507394","versionStart":"2025-01-01","quote":"§ 3.De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor kwalitatieve warmte-krachtinstallaties die aangesloten zijn op het transmissienet, of voor installaties in eilandwerking, een minimumsteun, als vermeld in paragraaf 1, toe per overgedragen warmte-krachtcertificaat dat werd toegekend met toepassing van artikel 7.1.2, § 2."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-783d7ff74ce1d0e3fa8d37e7","versionId":"1507394","versionStart":"2025-01-01","quote":"De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor kwalitatieve warmte-krachtinstallaties die aangesloten zijn op het transmissienet, of voor installaties in eilandwerking en die een startdatum hebben van voor 1 januari 2013, een minimumsteun toe van 18 euro per overgedragen warmte-krachtcertificaat dat vanaf 1 juli 2013 werd toegekend met toepassing van artikel 7.1.2, § 1."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-783d7ff74ce1d0e3fa8d37e7","versionId":"1507394","versionStart":"2025-01-01","quote":"Paragraaf 1 en 2, eerste en tweede lid, zijn van overeenkomstige toepassing."}],"actor":{"text":"Network operator also designated transmission operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Grant minimum support under paragraph 1 for eligible post-2012 certificates and stated legacy minimum support for qualifying transmission-connected or island installations.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Legacy start date before 1 January 2013; certificate awarded from 1 July 2013 under article 7.1.2 §1.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Archived legacy rate EUR 18 per transferred certificate.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 7.1.7.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-0f0d7b26-29ae-4aab-8720-b8860302e7bf

- inputSha256: `b5e56d043c85c36e3007c184d3acbc652fd9c0d7d197c6c5e97fe8309a34b3ed`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (context), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (cited), flemish-energy-decree-2009/p-73726890726178f5fbbe549b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0f0d7b26-29ae-4aab-8720-b8860302e7bf","kind":"exception","title":"Historical PV expansion certificate restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-825cb6ff052f0bb67672f56b","versionId":"1490020","versionStart":"2023-12-17","quote":"Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt."}],"actor":{"text":"Photovoltaic production installation owner or designated person","evidenceIds":["e1"]},"action":{"text":"Exclude covered expansion from green electricity certificates unless at least 36 months have elapsed since commissioning of installation or last expansion at same access point.","evidenceIds":["e1"]},"conditions":[{"text":"Original start date from 1 January 2013; expansion commissioned 1 September 2019 through 31 December 2022; same access point; combined maximum inverter power after expansion greater than 5 MW.","evidenceIds":["e1"]}],"timing":[{"text":"At least 36 months between specified commissioning events.","evidenceIds":["e1"]}],"quantities":[{"text":"Combined maximum inverter power greater than 5 MW.","evidenceIds":["e1"]}],"limitations":["Article 7.1.1.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-10f91ce2-b58d-4511-916a-9551bf1ba705

- inputSha256: `27f9c3daae0ca9bd09566f149d209a032e23a4b5f08fcf69c127f49e56b48fcf`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a0c73f3d70dcf3720ce7d447 (context), flemish-energy-decree-2009/p-7941510d17c9a4eb80cb6165 (cited), flemish-energy-decree-2009/p-8c5c2cc678f5d39ace7316be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-10f91ce2-b58d-4511-916a-9551bf1ba705","kind":"obligation","title":"Transitional annual hydrogen consumer reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"§4. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke verbruiker van waterstof met een verbruik op jaarbasis groter dan 18 TJ via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"1° de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"2° de verbruikte hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd afgenomen van elk afnamepunt voor waterstof;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"3° de zuiverheidsgraad van de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"4° de opdeling van de verbruikte hoeveelheid waterstof in energetisch en niet-energetisch verbruik tijdens het voorgaande kalenderjaar;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"5° voor zover van toepassing en voor zover de gegevens beschikbaar zijn de verbruikte hoeveelheid waterstof die voldoet aan een van de volgende voorwaarden:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"a) waterstof die wordt geproduceerd in aangepaste productie-installaties op basis van technologie voor de omzetting van methaan met stoom waarvoor vóór 20 november 2023 een besluit van de Europese Commissie met het oog op de toekenning van een subsidie uit hoofde van het innovatiefonds is bekendgemaakt en die een gemiddelde broeikasgasreductie van 70% op jaarbasis bereikt;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"b) waterstof die als tussenproduct voor de productie van conventionele transportbrandstoffen en biobrandstoffen wordt gebruikt;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"c) waterstof die wordt geproduceerd door het koolstofvrij maken van industrieel restgas en die wordt gebruikt ter vervanging van het specifieke gas waaruit zij wordt geproduceerd;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"d) waterstof die wordt geproduceerd als bijproduct of die wordt afgeleid van bijproducten in industriële installaties."}],"actor":{"text":"Hydrogen consumer","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"action":{"text":"Submit prior-year consumption, withdrawal-point quantities, purity, energy/non-energy breakdown and applicable specified consumption categories via VEKA electronic form.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Annual consumption greater than 18 TJ; Government has not yet established hydrogen obligations under article 12.2.1.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"exceptions":[{"text":"Specified categories reported where applicable and data available.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"timing":[{"text":"Before 1 April each year for previous calendar year.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"quantities":[{"text":"Strictly greater than 18 TJ annual consumption.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Article 15.3.5/26 assigned blocks 24–33. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93

- inputSha256: `f785af3c3460c64886e3a8da3180910115aeba1fdb03b2d8043863dbe402509c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (context), flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (cited), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93","kind":"prohibition","title":"EPB reporter must not solicit energy supply or compliance measures","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen."}],"actor":{"text":"EPB reporter","evidenceIds":["e1"]},"action":{"text":"Refrain from commercial proposals about energy supply to the building or measures to achieve EPB compliance.","evidenceIds":["e1"]},"conditions":[{"text":"During contact with the declarant.","evidenceIds":["e1"]}],"limitations":["Article 11.1.6/1 §1; distinguish independent technical advice from commercial proposals.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-11d1d0ba-5602-446b-80f3-815fce998bd2

- inputSha256: `8c8619a1eecbd8f68e20861be4724bec5a39cd71ca2982cf7227d50ba44efce4`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-32b0b14fbc64615be3792dbc (context), flemish-energy-decree-2009/p-f95961eaf57a25587615715b (cited), flemish-energy-decree-2009/p-1ebc76bae98def117f7d8528 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11d1d0ba-5602-446b-80f3-815fce998bd2","kind":"financial","title":"Energy loan default administrative fine brackets","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"§ 1. Als het VEKA vaststelt dat niet aan de verplichtingen, vastgesteld door of krachtens artikel 8.2.2, § 1, derde lid, of artikel 8.2.3, § 2, is voldaan, maant het VEKA de kredietnemer aan om binnen een gestelde termijn de betreffende verplichtingen na te leven."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"Als de kredietnemer bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de kredietnemer een administratieve geldboete op van:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"1° 300 euro voor een leningsbedrag tot en met 15.000 euro;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"2° 600 euro voor een leningsbedrag van 15.001 tot en met 30.000 euro;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"3° 900 euro voor een leningsbedrag van 30.001 euro tot en met 45.000 euro;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"4° 1200 euro voor een leningsbedrag vanaf 45.001 euro."}],"actor":{"text":"Borrower subject to obligations referenced by article 13.4.13(1).","evidenceIds":["e1"]},"action":{"text":"After VEKA notice and failure to comply, article 13.4.13(1) sets fines of EUR 300 for loan amount up to EUR 15,000, EUR 600 for EUR 15,001–30,000, EUR 900 for EUR 30,001–45,000, and EUR 1,200 from EUR 45,001.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Retain integer-euro boundary wording exactly; fractional-euro gaps require authoritative interpretation. Check articles 8.2.2 and 8.2.3 and actual loan conditions.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-1227c62a-c6a1-4ad5-8109-e0618546e327

- inputSha256: `ccf01f87870766553cd6db8f835f40b4146575cfbccfaa3fe82997a1a56fb88b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8f59e1d969695e84931599d6 (context), flemish-energy-decree-2009/p-821cde95edd32b050da68657 (cited), flemish-energy-decree-2009/p-f0e8b18df85f5b378bf72b36 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1227c62a-c6a1-4ad5-8109-e0618546e327","kind":"financial","title":"Purchase of injected electricity from small decentralised installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-821cde95edd32b050da68657","versionId":"1421904","versionStart":"2021-03-24","quote":"Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-821cde95edd32b050da68657","versionId":"1421904","versionStart":"2021-03-24","quote":"Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-821cde95edd32b050da68657","versionId":"1421904","versionStart":"2021-03-24","quote":"De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen."}],"actor":{"text":"Purchaser to be specified by the Flemish Government","evidenceIds":["e1","e2","e3"]},"action":{"text":"Purchase electricity produced by the covered decentralised installations and injected into the distribution network.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Maximum AC capacity 10 kVA; installed from 1 January 2021, or installed before that date with a digital meter.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Maximum AC capacity 10 kVA.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 15.3.5/13. Verify delegated purchasing party, minimum compensation, modalities and operative version; do not infer a guaranteed current tariff.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c

- inputSha256: `7518c660d5b96d2974d26619b6c07076eb7f83cad54aace26665004d3ca1e811`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-872740d7eda3b54a70223c28 (context), flemish-energy-decree-2009/p-7dd6c2660428d5ab79081b82 (cited), flemish-energy-decree-2009/p-4eadb79426f70d50695aa25c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c","kind":"financial","title":"Supplier public-service administrative fine","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7dd6c2660428d5ab79081b82","versionId":"1507431","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator legt de leverancier of de warmte- of koudeleverancier voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.3.2, 4°, of artikel 4/1.3.2, 4°, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"Impose administrative fine on energy or thermal supplier for breach of specified public-service obligations.","evidenceIds":["e1"]},"conditions":[{"text":"Article 4.3.2 point 4 or article 4/1.3.2 point 4.","evidenceIds":["e1"]}],"quantities":[{"text":"Minimum EUR 1,000; maximum 1% of offender turnover in Flemish energy market during preceding year.","evidenceIds":["e1"]}],"limitations":["Article 13.3.4/1. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b

- inputSha256: `05633d007bbe877c9ddc63d627a20425d41d57b23b5dfbe10b18f0c4632bfdc6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5c5c3d44afc3635b8db3651c (context), flemish-energy-decree-2009/p-d5c82ed5fd442602084840ce (cited), flemish-energy-decree-2009/p-f68f775fc1403a16980687f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b","kind":"financial","title":"Protected residential customer levy reduction","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-d5c82ed5fd442602084840ce","versionId":"1327750","versionStart":"2018-01-01","quote":"Het tarief, vermeld in artikel 14.1.2, 1°, van dit decreet, wordt verminderd tot 0,00 euro als residentiële afnemer, vermeld in artikel 14.1.1, § 2, een beschermde afnemer is als vermeld in artikel 1.1.1, § 2, 7°, van het Energiebesluit van 19 november 2010."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-d5c82ed5fd442602084840ce","versionId":"1327750","versionStart":"2018-01-01","quote":"Deze vermindering wordt toegepast pro rata temporis voor de periode dat de afnemer of het afnamepunt tot de categorieën, vermeld in het eerste lid, behoort."}],"actor":{"text":"Authority or collector applying article 14.1.2 point 1 tariff","evidenceIds":["e1","e2"]},"action":{"text":"Reduce the specified tariff to EUR 0 for qualifying protected residential customer, prorated for qualifying period.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Residential customer under article 14.1.1 §2 and protected customer under Energy Order of 19 November 2010.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Pro rata temporis for qualifying period.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"EUR 0 specified tariff.","evidenceIds":["e1","e2"]}],"limitations":["Article 14.1.3/1. Not an exemption from all energy charges; verify referenced definitions and current tariff.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-ministerial-decision p-e5522f5806fd40bcf597620a (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Artikel 53. ( 01/01/2019 - ... )
De volgende ruimtes worden vrijgesteld van de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010:
1° verblijfsruimtes voor dieren;
2° ruimtes voor energie-intensieve bewaring van plantaardige producten;
3° ruimtes voor energie-intensieve productie van plantaardige producten.
```

### flemish-energy-ministerial-decision p-f769ea18e0e9b6bf410e5858 (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Artikel 54. ( 01/01/2019 - ... )
Landbouwgebouwen met lage energiebehoefte zijn vrijgesteld van de geldende EPB-eisen, vermeld in het Energiebesluit van 19 november 2010.
```

### flemish-energy-ministerial-decision p-62726b0f7d7f5a94f9db1e6a (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Artikel 55. ( 19/12/2022 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, wordt in een algemene vrijstelling voorzien op het minimaal systeemrendement voor ruimteverwarming, vermeld in tabel 1 van hoofdstuk 5 van bijlage XII van het Energiebesluit van 19 november 2010, wanneer aan elk van onderstaande voorwaarden is voldaan:
1° het betreft een renovatie of functiewijziging waarbij de bestaande warmtepomp of ketel op gasvormige of vloeibare brandstof behouden blijft;
2° de warmtepomp of ketel op gasvormige of vloeibare brandstof is op het moment van de aanvraag tot stedenbouwkundige vergunning niet ouder dan 15 jaar;
3° de vloeroppervlakte die verwarmd wordt door de nieuwe/vernieuwde afgifte-elementen, bedraagt minder dan 25 % van de totale vloeroppervlakte.
```

### flemish-energy-decree-2010 p-7baaf2b6af4214a392e95e10 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
§ 7. De minister kan nadere regels vastleggen over de voorwaarden en de modaliteiten voor de procedure tot het aanvragen van de uitbetaling.
```

### flemish-energy-decree-2010 p-861e5094a466b0dcb66f7439 (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Gebouwen van landbouwbedrijven met een lage energiebehoefte en gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt, met uitzondering van EPW- en EPN-eenheden, kunnen worden vrijgesteld van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-50c960768fc6ef558498d9b7 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
§ 1. Een eigenaar of de houder van een zakelijk recht die een opstalrecht of een erfpachtrecht op een residentieel gebouw of op een residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat residentiële gebouwen.
Het energieprestatiecertificaat residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.
De eigenaar of houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een residentieel gebouw of op een residentiële gebouweenheid draagt de eigenaar of de houder van een zakelijk recht aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat residentiële gebouwen over.
```

### flemish-energy-decree-2009 p-158fb67c86e039bc42fb7c00 (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
§ 2. Voor de aflevering van energieprestatiecertificaten bij bouw wordt de verslaggever aangewezen als energiedeskundige.
```

### flemish-energy-decree-2009 p-8bc2c9b2c1a2e315278cdd43 (cited by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :
1° voor beschermde monumenten of gebouwen die deel uitmaken van een beschermd landschap, stads- of dorpsgezicht of gebouwen die opgenomen zijn in de inventaris van het bouwkundige erfgoed voor zover de toepassing van bepaalde EPB-eisen hun karakter of aanzicht op onaanvaardbare wijze zou veranderen;
2° voor gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;
3° als voor het verkrijgen van de omgevingsvergunning of de melding de tussenkomst van een architect niet vereist is;
4° als het behalen van de EPB-eisen bij bestaande gebouwen en bij nieuwe gebouwen technisch, functioneel of economisch niet haalbaar is;
5° voor industriële gebouwen of werkplaatsen;
6° voor tijdelijke constructies;
7° voor alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;
8° voor niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt;
9° voor de niet voor bewoning bestemde gedeelten met een maximale bruikbare vloeroppervlakte van 50 m2 met een andere functie dan industrie of landbouw, gelegen in industriële gebouwen, niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt.
Als de Vlaamse Regering wat punt 3° betreft een vrijstelling toestaat, als vermeld in het eerste lid, 3°, dan gelden de EPB-eisen, vermeld in artikel 11.1.1, § 2.
```

### flemish-energy-decree-2009 p-f515228711689769dde7cf2a (context by lk-0cf09d12-dd58-4d4d-a426-fa0d67248010)

```text
Met behoud van de toepassing van artikel 4.1.22/4 en 4.1.22/5 is de syndicus, vermeld in artikel 3.89 van het Burgerlijk Wetboek, gemachtigd om in het kader van de door of krachtens het Burgerlijk Wetboek vastgestelde taken met betrekking tot het administratieve, technische en financiële beheer van het gebouw waarvoor hij door de vereniging van mede-eigenaars als syndicus is aangesteld, voor dat hele gebouw bij de netbeheerder of zijn werkmaatschappij alle EAN-codes op te vragen, te verwerken en te gebruiken voor de uitvoering van die beheerstaken.
De betrokkenen zijn de syndicus, en de eigenaars en gebruikers van de gebouweenheden in het gebouw.
Voor de verwerking van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, is de syndicus de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De syndicus bewaart die gegevens uiterlijk tot de einddatum van zijn mandaat.
```

### flemish-energy-decree-2009 p-ae682ffec70ff4ff862bf4ff (context by lk-0d49028c-48ef-4efb-8499-abd8483ae572)

```text
§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan.
```

### flemish-energy-decree-2009 p-e4ac82810b81b45132459c17 (cited by lk-0d49028c-48ef-4efb-8499-abd8483ae572, lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93)

```text
De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG.
De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.
De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
De energieprestatie van een gebouw wordt op transparante wijze uitgedrukt.
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (cited by lk-0d49028c-48ef-4efb-8499-abd8483ae572, lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-b80aa551566400ce8ca12b07 (context by lk-0da39f7d-3653-4ba7-959d-b8ce663aee40)

```text
§ 2. De netbeheerders brengen minstens één keer per jaar warmte-krachtcertificaten die aan hen werden overgedragen op de markt om de kosten die verbonden zijn aan de verplichting, vermeld in paragraaf 1, te recupereren. De Vlaamse Nutsregulator zorgt voor de transparantie en de regulariteit van de verkoop van die warmtekrachtcertificaten door de netbeheerders. De Vlaamse Regering kan nadere regels bepalen betreffende de manier waarop, de voorwaarden waaronder en het tijdsbestek waarbinnen de netbeheerder de certificaten terug op de markt brengt.
De lijsten van de overgedragen warmte-krachtcertificaten en van de warmte-krachtcertificaten die door de netbeheerders op de markt werden gebracht, worden maandelijks door de netbeheerders aan de Vlaamse Nutsregulator meegedeeld.
Vanaf het jaar 2010 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de meerkosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1. De te verdelen kosten worden per netbeheerder beperkt tot een percentage van het distributiebudget, dat overeenstemt met het aandeel dat de kosten van de verplichting voor alle betrokken netbeheerders samen vertegenwoordigt in het totale distributiebudget, plus 5 %.
Vanaf het jaar 2015 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1.
```

### flemish-energy-decree-2009 p-783d7ff74ce1d0e3fa8d37e7 (cited by lk-0da39f7d-3653-4ba7-959d-b8ce663aee40)

```text
§ 3.De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor kwalitatieve warmte-krachtinstallaties die aangesloten zijn op het transmissienet, of voor installaties in eilandwerking, een minimumsteun, als vermeld in paragraaf 1, toe per overgedragen warmte-krachtcertificaat dat werd toegekend met toepassing van artikel 7.1.2, § 2.
De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor kwalitatieve warmte-krachtinstallaties die aangesloten zijn op het transmissienet, of voor installaties in eilandwerking en die een startdatum hebben van voor 1 januari 2013, een minimumsteun toe van 18 euro per overgedragen warmte-krachtcertificaat dat vanaf 1 juli 2013 werd toegekend met toepassing van artikel 7.1.2, § 1.
Paragraaf 1 en 2, eerste en tweede lid, zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-77a7f72d9891b16274ca3a61 (context by lk-0da39f7d-3653-4ba7-959d-b8ce663aee40)

```text
§ 4. Als de steun, vermeld in paragraaf 1 en 3, door een beslissing van de Vlaamse overheid niet langer wordt toegekend, vergoedt het Vlaamse Gewest de geleden schade voor bestaande installaties.
```

### flemish-energy-decree-2009 p-ac7b6205303a0c239b869569 (context by lk-0f0d7b26-29ae-4aab-8720-b8860302e7bf; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. Wat betreft installaties met startdatum voor 1 januari 2013 en gelegen in het Vlaamse Gewest, wordt een groenestroomcertificaat toegekend aan de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, voor iedere 1 000 kWh elektriciteit die in de installatie wordt opgewekt uit hernieuwbare energiebronnen.
Een productie-installatie met startdatum voor 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de periode van tien jaar. Indien de installatie in aanmerking komt voor de minimumsteun, vermeld in artikel 7.1.6, en die periode langer is dan tien jaar, krijgt de installatie groenestroomcertificaten gedurende de periode dat de installatie in aanmerking komt voor de minimumsteun.
In afwijking van het tweede lid kan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, aan het VEKA een verlenging van de steunperiode, vermeld in het tweede lid, aanvragen uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid voor de periode die nodig is om het aantal groenestroomcertificaten te ontvangen dat overeenkomt met het aantal groenestroomcertificaten, toe te kennen volgens het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd, voor zover:
1° de installatie werd geïnstalleerd en uitgebaat volgens de regels van de kunst;
2° de opwekking van groene stroom niet gebeurt op basis van zonne-energie;
3° het aantal al ontvangen groenestroomcertificaten minstens 5 % ligt onder het aantal groenestroomcertificaten dat overeenkomt met het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd.
In afwijking van het tweede en derde lid, krijgt een productie-installatie met startdatum voor 1 januari 2013 aanvullend een aantal groenestroomcertificaten gedurende de periode van vijf jaar na het verstrijken van de periode, vermeld in het tweede en derde lid, op basis van een bandingfactor die berekend is voor het deel van de oorspronkelijke investering of van eventuele extra investeringen in de installatie, dat op het moment van het verstrijken van de periode, vermeld in het tweede en derde lid, nog niet is afgeschreven. Ook indien er geen oorspronkelijke investering of extra investeringen zijn die nog niet zijn afgeschreven, wordt een bandingfactor berekend. Daarbij worden dan geen investeringskosten in rekening gebracht. De extra investeringen zijn uitgevoerd en in gebruik genomen voor 1 juli 2013. De waarde van de extra, nog niet volledig afgeschreven investeringen wordt enkel in rekening gebracht indien die minstens :
a) [... (vernietigd arrest Grondwettelijk Hof nr. 8/2014 van 23 januari 2014)]
b) 100.000 euro bedraagt; en
c) uitsluitend essentiële componenten betreft met het oog op groenestroomproductie.
Het aantal groenestroomcertificaten dat gedurende de periode, vermeld in het vierde lid, voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum voor 1 januari 2013 wordt toegekend, is gelijk aan 1, vermenigvuldigd met de voor die installatie van toepassing zijnde bandingfactor. De bandingfactor is in dit geval maximaal gelijk aan 1. De periode, vermeld in het vierde lid, kan eenmalig met vijf jaar worden verlengd voor zover nog altijd aan de voorwaarden, vermeld in het vierde lid wordt voldaan. Voor die nieuwe periode wordt een nieuwe bandingfactor berekend die maximaal gelijk is aan Btot voor het lopende kalenderjaar. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een verlenging van de steunperiode, vermeld in het vierde lid, aanvragen voor de eerste vijfjarige periode uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid, indien geen verlenging op basis van het derde lid werd verkregen of uiterlijk zes maanden na het verstrijken van de termijn van verlenging, vermeld in het derde lid, indien wel een verlenging op basis van het derde lid werd verkregen, of als de aanvraag tot verlenging op basis van het derde lid door het VEKA werd geweigerd uiterlijk zes maanden vanaf die weigering. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een tweede vijfjarige periode, vermeld in dit lid, aanvragen uiterlijk zes maanden na het verstrijken van de eerste vijfjarige periode vermeld in het vierde lid.
Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking. Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid.
§1/1. Om de verlengingsaanvragen, vermeld in paragraaf 1, te behandelen en verwerken, betaalt de aanvrager vóór het indienen van de aanvraag een re tributie aan het Energiefonds, vermeld in artikel 3.2.1. De retributie bedraagt 4000 e
[... 4 more characters]
```

### flemish-energy-decree-2009 p-825cb6ff052f0bb67672f56b (cited by lk-0f0d7b26-29ae-4aab-8720-b8860302e7bf)

```text
§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend.
Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd.
Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten.
Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt.
```

### flemish-energy-decree-2009 p-73726890726178f5fbbe549b (context by lk-0f0d7b26-29ae-4aab-8720-b8860302e7bf)

```text
§ 3. De Vlaamse Regering kan, in afwijking van § 2, derde lid, bepalen dat aan installaties waaraan groenestroomcertificaten werden toegekend, na afloop van de periode waarin de installatie voor steun in aanmerking komt op grond van § 2, derde lid, extra groenestroomcertificaten worden toegekend. Installaties die als brandstof gebruikmaken van biomassa komen echter niet in aanmerking voor een dergelijke verlenging.
De Vlaamse Regering legt de periode en de voorwaarden vast voor de toekenning van die extra certificaten, inclusief de manier waarop de bandingfactoren voor die extra steunperiode worden berekend.
Het aantal extra groenestroomcertificaten dat kan worden toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in een dergelijke installatie, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor. De bandingfactor is maximaal gelijk aan Btot
```

### flemish-energy-decree-2009 p-a0c73f3d70dcf3720ce7d447 (context by lk-10f91ce2-b58d-4511-916a-9551bf1ba705)

```text
§3. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke waterstofproducent met een productie op jaarbasis groter dan 18 TJ via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:
1° het adres van de productie-installatie;
2° de geproduceerde hoeveelheid waterstof en de productiecapaciteit tijdens het voorgaande kalenderjaar;
3° de geproduceerde hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd geïnjecteerd in elk injectiepunt voor waterstof;
4° de zuiverheidsgraad van de geproduceerde waterstof tijdens het voorgaande kalenderjaar;
5° de energiebronnen waaruit deze waterstof werd geproduceerd tijdens het voorgaande kalenderjaar;
6° de hoeveelheid waterstof geproduceerd met afvang en geologische opslag van koolstofdioxide tijdens het voorgaande kalenderjaar;
7° de hoeveelheid waterstof ter plaatse verbruikt tijdens het voorgaande kalenderjaar;
8° voor zover van toepassing de geproduceerde hoeveelheid waterstof die voldoet aan een van de volgende voorwaarden:
a) waterstof die wordt geproduceerd in aangepaste productie-installaties op basis van technologie voor de omzetting van methaan met stoom waarvoor vóór 20 november 2023 een besluit van de Europese Commissie met het oog op de toekenning van een subsidie uit hoofde van het innovatie- fonds is bekendgemaakt en die een gemiddelde broeikasgasreductie van 70% op jaarbasis bereikt;
b) voor zover de gegevens beschikbaar zijn waterstof die als tussenproduct voor de productie van conventionele transportbrandstoffen en biobrandstoffen wordt gebruikt;
c) waterstof die wordt geproduceerd door het koolstofvrij maken van industrieel restgas en die wordt gebruikt ter vervanging van het specifieke gas waaruit zij wordt geproduceerd;
d) waterstof die wordt geproduceerd als bijproduct of die wordt afgeleid van bijproducten in industriële installaties.
```

### flemish-energy-decree-2009 p-7941510d17c9a4eb80cb6165 (cited by lk-10f91ce2-b58d-4511-916a-9551bf1ba705)

```text
§4. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke verbruiker van waterstof met een verbruik op jaarbasis groter dan 18 TJ via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:
1° de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;
2° de verbruikte hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd afgenomen van elk afnamepunt voor waterstof;
3° de zuiverheidsgraad van de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;
4° de opdeling van de verbruikte hoeveelheid waterstof in energetisch en niet-energetisch verbruik tijdens het voorgaande kalenderjaar;
5° voor zover van toepassing en voor zover de gegevens beschikbaar zijn de verbruikte hoeveelheid waterstof die voldoet aan een van de volgende voorwaarden:
a) waterstof die wordt geproduceerd in aangepaste productie-installaties op basis van technologie voor de omzetting van methaan met stoom waarvoor vóór 20 november 2023 een besluit van de Europese Commissie met het oog op de toekenning van een subsidie uit hoofde van het innovatiefonds is bekendgemaakt en die een gemiddelde broeikasgasreductie van 70% op jaarbasis bereikt;
b) waterstof die als tussenproduct voor de productie van conventionele transportbrandstoffen en biobrandstoffen wordt gebruikt;
c) waterstof die wordt geproduceerd door het koolstofvrij maken van industrieel restgas en die wordt gebruikt ter vervanging van het specifieke gas waaruit zij wordt geproduceerd;
d) waterstof die wordt geproduceerd als bijproduct of die wordt afgeleid van bijproducten in industriële installaties.
```

### flemish-energy-decree-2009 p-8c5c2cc678f5d39ace7316be (context by lk-10f91ce2-b58d-4511-916a-9551bf1ba705)

```text
...
```

### flemish-energy-decree-2009 p-0dd8b0c7c5e81b22011767ca (context by lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93)

```text
§ 2. Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen. De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever.
Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af. De aangifteplichtige neemt mede op voorstel van de architect, de uiteindelijke beslissing over de maatregelen om te voldoen aan de EPB-eisen en de eventuele noodzakelijke bijsturingen.
```

### flemish-energy-decree-2009 p-32b0b14fbc64615be3792dbc (context by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§ 6. De vordering tot betaling van de administratieve geldboete verjaart na verloop van vijf jaar, te rekenen van de dag waarop ze is ontstaan. De verjaring wordt gestuit op de wijze en onder de voorwaarden die bepaald zijn bij artikel 2244 en volgende van het Burgerlijk Wetboek.
```

### flemish-energy-decree-2009 p-f95961eaf57a25587615715b (cited by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§ 1. Als het VEKA vaststelt dat niet aan de verplichtingen, vastgesteld door of krachtens artikel 8.2.2, § 1, derde lid, of artikel 8.2.3, § 2, is voldaan, maant het VEKA de kredietnemer aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de kredietnemer bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de kredietnemer een administratieve geldboete op van:
1° 300 euro voor een leningsbedrag tot en met 15.000 euro;
2° 600 euro voor een leningsbedrag van 15.001 tot en met 30.000 euro;
3° 900 euro voor een leningsbedrag van 30.001 euro tot en met 45.000 euro;
4° 1200 euro voor een leningsbedrag vanaf 45.001 euro.
```

### flemish-energy-decree-2009 p-1ebc76bae98def117f7d8528 (context by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§ 2. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief. De met redenen omklede kennisgeving vermeldt het bedrag van de administratieve geldboete, de bepalingen die van belang zijn en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-8f59e1d969695e84931599d6 (context by lk-1227c62a-c6a1-4ad5-8109-e0618546e327)

```text
§ 2. In afwijking van artikel 11.1.6/1, § 1, tweede lid, beschikken verslaggevers over een termijn tot en met 30 juni 2017 om de mandaten, functies of activiteiten die tot de onverenigbaarheid, vermeld in artikel 11.1.6/1, § 1, tweede lid, aanleiding geven neer te leggen, en om desgevallend hun statuten aan te passen. Als de verslaggever nalaat de onverenigbare mandaten of functies neer te leggen, dan kan het VEKA de erkenning intrekken.
```

### flemish-energy-decree-2009 p-821cde95edd32b050da68657 (cited by lk-1227c62a-c6a1-4ad5-8109-e0618546e327)

```text
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht.
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht.
De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen.
```

### flemish-energy-decree-2009 p-f0e8b18df85f5b378bf72b36 (context by lk-1227c62a-c6a1-4ad5-8109-e0618546e327)

```text
§ 1. De Vlaamse Regering kan een steunprogramma opstellen ter ondersteuning van de energetische renovatie van niet-energiezuinige woningen of wooneenheden met tegemoetkomingen ten voordele van nieuwe eigenaars van die woningen of wooneenheden.
Deze tegemoetkoming kan de vorm aannemen van een rentesubsidie.
De Vlaamse Regering kan de procedure voor aanvraag en toekenning bepalen.
```

### flemish-energy-decree-2009 p-872740d7eda3b54a70223c28 (context by lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.1.22, 2° tot en met 4°, en artikel 4/1.1.6, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar.
```

### flemish-energy-decree-2009 p-7dd6c2660428d5ab79081b82 (cited by lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c)

```text
De Vlaamse Nutsregulator legt de leverancier of de warmte- of koudeleverancier voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.3.2, 4°, of artikel 4/1.3.2, 4°, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar.
```

### flemish-energy-decree-2009 p-4eadb79426f70d50695aa25c (context by lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c)

```text
De Vlaamse Nutsregulator legt aan iedere natuurlijke persoon of rechtspersoon die de gegevens die de netbeheerder verzamelt conform artikel 4.1.8/2, aanwendt op een wijze die niet in overeenstemming is met de bepalingen van dit decreet en de uitvoeringsbesluiten ervan, een administratieve geldboete op die niet lager mag zijn dan 1000 euro en niet hoger mag zijn dan 20 miljoen euro of voor een onderneming 4% van de totale wereldwijde jaaromzet in het voorgaande boekjaar, als dat cijfer hoger is.
```

### flemish-energy-decree-2009 p-5c5c3d44afc3635b8db3651c (context by lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b)

```text
De heffing, vermeld in dit hoofdstuk, wordt van rechtswege met ingang van heffingsjaar 2019 jaarlijks op 1 januari geïndexeerd door het tarief, vermeld in artikel 14.1.2, te vermenigvuldigen met het indexcijfer van de consumptieprijzen, vastgesteld voor de maand oktober van het vorige heffingsjaar, en te delen door het indexcijfer van de consumptieprijzen, vastgesteld voor de maand december van het jaar 2017.
```

### flemish-energy-decree-2009 p-d5c82ed5fd442602084840ce (cited by lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b)

```text
Het tarief, vermeld in artikel 14.1.2, 1°, van dit decreet, wordt verminderd tot 0,00 euro als residentiële afnemer, vermeld in artikel 14.1.1, § 2, een beschermde afnemer is als vermeld in artikel 1.1.1, § 2, 7°, van het Energiebesluit van 19 november 2010.
Deze vermindering wordt toegepast pro rata temporis voor de periode dat de afnemer of het afnamepunt tot de categorieën, vermeld in het eerste lid, behoort.
```

### flemish-energy-decree-2009 p-f68f775fc1403a16980687f1 (context by lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b)

```text
§ 1. De Vlaamse Regering kan nadere regels bepalen betreffende de procedure en de modaliteiten voor de vordering van de heffing door de toegangshouder, de betaling van de geïnde bedragen aan het Energiefonds en de invordering. Ze bepaalt welke informatie aan de Vlaamse Belastingdienst moet worden meegedeeld en de inlichtingen die nodig zijn voor de controle en de invordering van de heffing.
```


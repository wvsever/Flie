# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 11.8,
  "detail": "run by the remote factory executor at 60c612fabdb90150ba0753dd4417eee0e5577a59"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 60c612fabdb90150ba0753dd4417eee0e5577a59"
 }
]
```

## lk-173306d3-0bd3-4950-8187-c0f8d78e4d7a

- inputSha256: `a6a34a3c2b31aad79243fbf1b343bc9a0248e33137d85bc8746714d80dbff9e2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a9a31b0952c59888273f8658 (context), flemish-energy-decree-2009/p-872740d7eda3b54a70223c28 (cited), flemish-energy-decree-2009/p-7dd6c2660428d5ab79081b82 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-173306d3-0bd3-4950-8187-c0f8d78e4d7a","kind":"financial","title":"Network operator public-service administrative fine","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-872740d7eda3b54a70223c28","versionId":"1507418","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.1.22, 2° tot en met 4°, en artikel 4/1.1.6, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"Impose administrative fine on network or thermal network operator for breach of specified public-service obligations.","evidenceIds":["e1"]},"conditions":[{"text":"Article 4.1.22 points 2–4 or article 4/1.1.6.","evidenceIds":["e1"]}],"quantities":[{"text":"Minimum EUR 1,000; maximum 1% of offender turnover in Flemish energy market during preceding year.","evidenceIds":["e1"]}],"limitations":["Article 13.3.3. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-42054b22-e8e7-4a87-b6e5-5f5f63412ff6

- inputSha256: `af6489ebf99314f85e71fbd4768fadc56ca91672a7018d9f4b53e3615b4c63ce`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-30005bc1234bcf7ec76f045a (context), flemish-energy-decree-2009/p-88fec79c126d4067b2ab0698 (cited), flemish-energy-decree-2009/p-94fc74ad615e1ffd5babb4de (context), flemish-energy-decree-2009/p-ce2a8618d10b490e1e705739 (cited), flemish-energy-decree-2009/p-9e22097e8a1db1e4a06f7140 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42054b22-e8e7-4a87-b6e5-5f5f63412ff6","kind":"prohibition","title":"Network operator electricity storage restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-88fec79c126d4067b2ab0698","versionId":"1507315","versionStart":"2025-01-01","quote":"§ 1. Een netbeheerder en zijn werkmaatschappij mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-88fec79c126d4067b2ab0698","versionId":"1507315","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid mogen de netbeheerders elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren als het gaat om volledig geïntegreerde netwerkcomponenten en de Vlaamse Nutsregulator zijn goedkeuring heeft verleend of als aan elk van de volgende voorwaarden is voldaan:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-88fec79c126d4067b2ab0698","versionId":"1507315","versionStart":"2025-01-01","quote":"1° andere partijen, na een open, transparante en niet-discriminerende aanbestedingsprocedure, die de Vlaamse Nutsregulator toetst en goedkeurt, hebben geen recht verworven om dergelijke faciliteiten te bezitten, te ontwikkelen, te beheren of te exploiteren, of kunnen die diensten niet tegen redelijke kosten en binnen een redelijke termijn aanbieden;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-88fec79c126d4067b2ab0698","versionId":"1507315","versionStart":"2025-01-01","quote":"2° dergelijke faciliteiten zijn nodig voor de netbeheerders om hun verplichtingen na te leven in het kader van een efficiënt, betrouwbaar en veilig beheer van het distributiesysteem, vermeld in titel IV van dit decreet. De faciliteiten worden niet gebruikt om elektriciteit op de elektriciteitsmarkten of op de markten voor lokaal congestiebeheer te kopen of te verkopen;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-88fec79c126d4067b2ab0698","versionId":"1507315","versionStart":"2025-01-01","quote":"3° de Vlaamse Nutsregulator heeft de noodzaak van een dergelijke afwijking beoordeeld, heeft de aanbestedingsprocedure, waaronder de voorwaarden van die aanbestedingsprocedure, geëvalueerd en heeft zijn goedkeuring verleend."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-88fec79c126d4067b2ab0698","versionId":"1507315","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator kan regels of inkoopbepalingen opstellen voor de aanbestedingsprocedure om de billijkheid van de procedure te garanderen."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-ce2a8618d10b490e1e705739","versionId":"1507315","versionStart":"2025-01-01","quote":"§ 3. Paragraaf 1 is niet van toepassing op elektriciteitsopslagfaciliteiten die gebruikt worden in het kader van het energiebeheer van de eigen gebouwen."}],"actor":{"text":"Network operator and operating company","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Must not own, develop, manage or operate electricity storage facilities except under statutory derogations.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"Fully integrated network component with regulator approval; or all specified tender, necessity, non-market-use and regulatory approval conditions; own-building energy management excluded from §1.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 4.1.8/1/1 §§1 and 3. Verify all derogation conditions and operator role; distinguish ordinary battery installers.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-4f6c37ab-3c88-407a-b5f1-b590bca0a0a9

- inputSha256: `42195cd41682117cdb62ef1ecbbaf5b874fe51707344c8ead3f04699d7277a4c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2b29d20d97477736145639b0 (context), flemish-energy-decree-2009/p-07fa902181525814c8368ecc (cited), flemish-energy-decree-2009/p-9cf7c27407ac959b449ec1cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f6c37ab-3c88-407a-b5f1-b590bca0a0a9","kind":"prohibition","title":"Network operator commercial energy services restrictions and transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-07fa902181525814c8368ecc","versionId":"1481706","versionStart":"2023-09-04","quote":"Een netbeheerder en zijn werkmaatschappij ondernemen geen activiteiten inzake het aanbieden van commerciële energiediensten of het optreden als aggregator, deelnemer aan flexibiliteit of dienstverlener van flexibiliteit."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-07fa902181525814c8368ecc","versionId":"1481706","versionStart":"2023-09-04","quote":"Niettegenstaande het eerste lid kan de netbeheerder of zijn werkmaatschappij tot uiterlijk 31 december 2024 diensten aanbieden aan aandeelhouders/vennoten of op grond van een openbaredienstverplichting die door dit decreet en zijn uitvoeringsbesluiten worden opgelegd, of die voortvloeien uit de gunning van overheidsopdrachten, uitgeschreven door een andere aanbestedende overheid dan de overheden die aandeelhouder/vennoot zijn en voor zover die gunning betrekking heeft op energiediensten die rechtstreeks ten gunste komen van die aandeelhouders/vennoten. De netbeheerder of zijn werkmaatschappij kan de uitvoering van de voormelde diensten die uiterlijk op 31 december 2024 al zijn opgestart, voortzetten tot uiterlijk 31 december 2027."}],"actor":{"text":"Network operator and operating company","evidenceIds":["e1","e2"]},"action":{"text":"Do not offer commercial energy services or act as aggregator, flexibility participant or flexibility service provider.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Specified shareholder/member services, public-service obligations and qualifying public procurement services allowed under transition; qualifying services already started by 31 December 2024 may continue until 31 December 2027.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Transition dates 31 December 2024 and 31 December 2027.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.1.8/1. Verify actual service classification, transition eligibility and amendments.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-901b0680-f62e-4e98-9479-5e774852118a

- inputSha256: `46bf99acde64f86a92de91be02a144ac607fd3e300349b6ce530d582ad49aadb`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-da126d8471f0f7e8063cfe64 (context), flemish-energy-decree-2009/p-5b2ff0d85e8ac90a0e800199 (cited), flemish-energy-decree-2009/p-ee5115caeb3a2707e85d85f3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-901b0680-f62e-4e98-9479-5e774852118a","kind":"obligation","title":"Market-oriented procurement of non-frequency ancillary services","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"§ 2. Bij het verrichten van de taken, vermeld in paragraaf 1, kopen de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit de niet-frequentiegerelateerde ondersteunende diensten aan die nodig zijn voor hun net, volgens transparante, niet-discriminerende en marktgerichte procedures, tenzij de Vlaamse Nutsregulator van oordeel is dat de marktgebaseerde verlening van niet-frequentiegerelateerde ondersteunende diensten economisch niet efficiënt is en een afwijking heeft toegestaan. De Vlaamse Nutsregulator werkt de nadere regels in verband met die afwijking uit in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"De verplichting om niet-frequentiegerelateerde ondersteunende diensten in te kopen, is niet van toepassing op volledig geïntegreerde netwerkcomponenten. De Vlaamse Nutsregulator bepaalt in de technische reglementen waarvoor die vrijstelling niet geldt."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"Bij de aankoop van de diensten, vermeld in het eerste lid, wordt de effectieve deelname gewaarborgd van alle marktdeelnemers, waaronder marktdeelnemers die energie uit hernieuwbare bronnen aanbieden, marktdeelnemers die aan vraagrespons en flexibiliteit doen, exploitanten van elektriciteitsopslagfaciliteiten, dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie doen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit behandelen de dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie van vraagrespons doen, met inachtneming van hun technische mogelijkheden, niet-discriminerend ten opzichte van producenten bij het verrichten van de taken, vermeld in paragraaf 1."}],"actor":{"text":"Electricity distribution and local electricity transport network operators","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Procure needed non-frequency ancillary services through transparent nondiscriminatory market-oriented procedures and ensure effective participation of specified market participants; treat flexibility and demand-response aggregators nondiscriminatorily relative to producers considering technical abilities.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Regulator-approved economic inefficiency derogation; fully integrated network components exempt unless technical regulations specify otherwise.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.17/6. assigned blocks 3–6. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc

- inputSha256: `76572c3ae1ed064520649e587cc455a7c9e1712b3b887b859780c0e90bb83034`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e0270784cce543d79d90ca1d (context), flemish-energy-decree-2009/p-374ffb88b2e95241f1d431c2 (cited), flemish-energy-decree-2009/p-c8c2f0873eb562fe4022f1b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc","kind":"reference","title":"Non-reserved technical flexibility in unforeseen operational conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-374ffb88b2e95241f1d431c2","versionId":"1540836","versionStart":"2026-03-21","quote":"§ 2. In geval van onvoorziene uitzonderlijke netuitbatingsomstandigheden en als alle commerciële middelen uitgeput zijn, tenzij de aankoop ervan economisch niet efficiënt is, kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet de modulatie van productie-installaties en elektriciteitsopslagfaciliteiten verplichten. Deze situatie wordt niet-gereserveerde technische flexibiliteit genoemd."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-374ffb88b2e95241f1d431c2","versionId":"1540836","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke productie-installaties en elektriciteitsopslagfaciliteiten het eerste lid van toepassing is."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-374ffb88b2e95241f1d431c2","versionId":"1540836","versionStart":"2026-03-21","quote":"De nadere regels over de onvoorziene uitzonderlijke netuitbatingsomstandigheden en de economische efficiëntie en de uitputting van de commerciële middelen, vermeld in het eerste lid, worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit."}],"actor":{"text":"Electricity distribution or local electricity transport network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"May require modulation of designated production or electricity storage installations during unforeseen exceptional operating conditions.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Commercial means exhausted unless purchase economically inefficient; Government-designated installation categories.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 4.1.17/5.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9b0a3475-b25a-4a5a-8a6e-2d7905503328

- inputSha256: `456a3976b141fa14825b3d12e2866db0c19fb2edd807914d6142e20b0e83413e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ec32637ea7b8e688ab9f41e9 (context), flemish-energy-decree-2009/p-45adfe90f56406d98a3744d5 (cited), flemish-energy-decree-2009/p-efec793f2579735bc0db2fe3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9b0a3475-b25a-4a5a-8a6e-2d7905503328","kind":"threshold","title":"Network operating company executive remuneration cap","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-45adfe90f56406d98a3744d5","versionId":"1356224","versionStart":"2019-01-01","quote":"De jaarlijkse bezoldiging van de gedelegeerd bestuurder, de CEO en de leden van het managementcomité van de werkmaatschappij mag niet meer bedragen dan de jaarlijkse bezoldiging van de minister-president van de Vlaamse Regering. Hoofdstuk 5 van het decreet van 22 november 2013 betreffende deugdelijk bestuur in de Vlaamse publieke sector is op die functies van overeenkomstige toepassing."}],"actor":{"text":"Managing director, CEO and management committee members of operating company","evidenceIds":["e1"]},"action":{"text":"Limit annual remuneration to that of Flemish Minister-President; apply referenced public-sector governance provisions correspondingly.","evidenceIds":["e1"]},"limitations":["Article 4.1.5/2. Verify applicable remuneration definition and governance law.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-bc2f4d0b-a555-42cb-b28b-1e344b0ac86e

- inputSha256: `9d7948e9db0c556171a8918842cb0f4c601d28b0d2fce559c17c0d102adf8c5e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-19a95751910eb38ac8ff654e (context), flemish-energy-decree-2009/p-5a52e8c4d6ad2b4ab8bb5a16 (cited), flemish-energy-decree-2009/p-015ba4ef1d176127ac39f763 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc2f4d0b-a555-42cb-b28b-1e344b0ac86e","kind":"deadline","title":"Network territory compliance following municipal merger","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5a52e8c4d6ad2b4ab8bb5a16","versionId":"1507480","versionStart":"2025-01-01","quote":"§2. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot wier werkingsgebied gemeenten behoren die worden samengevoegd tot een nieuwe gemeente als bedoeld in deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur maar die voorafgaand aan de samenvoeging tot verschillende distributienetbeheerders behoorden tot 1 januari van het tweede jaar volgende op de inwerkingtreding van die samenvoeging de tijd om opnieuw te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, waarbij onderling gebieden kunnen worden uitgewisseld."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5a52e8c4d6ad2b4ab8bb5a16","versionId":"1507480","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder."}],"actor":{"text":"Affected distribution network operators and regulator","evidenceIds":["e1","e2"]},"action":{"text":"Restore compliance with network territory conditions following qualifying municipal merger; may exchange territories; regulator redesignates or amends designation where necessary.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Merged municipalities previously belonged to different distribution network operators.","evidenceIds":["e1","e2"]}],"timing":[{"text":"By 1 January of second year following merger entry into force.","evidenceIds":["e1","e2"]}],"limitations":["Article 15.3.5/18. assigned blocks 4–5. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e3b9289d-a1a8-4ed9-8ee8-44f62d0db4aa

- inputSha256: `faff77dc67933457b6cec00a603586e319e45a3cd48499222ff5bbce4ecc1c2a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d8c556b93934b465a332278d (context), flemish-energy-decree-2009/p-0752401d8da4c1c0861dd5d2 (cited), flemish-energy-decree-2009/p-8855c8981be4759d9e9996f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e3b9289d-a1a8-4ed9-8ee8-44f62d0db4aa","kind":"obligation","title":"Mandatory energy levy assessment roll particulars","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"De kohieren bevatten op straffe van nietigheid:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"1° de naam van de heffingsplichtige;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"2° de verwijzing naar dit decreet;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"3° het heffingsjaar;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"4° de berekening en het bedrag van de verschuldigde heffing;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"5° de datum van uitvoerbaarverklaring;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"6° de handtekening van de ambtenaar die ermee belast is het kohier uitvoerbaar te verklaren."}],"actor":{"text":"Designated official","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Include payer name, decree reference, levy year, calculation and amount, enforceability date and responsible official signature in assessment roll.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"Missing required particulars subject to nullity.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 14.3.5 §1. Distinguish roll particulars from notice particulars.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-a9a31b0952c59888273f8658 (context by lk-173306d3-0bd3-4950-8187-c0f8d78e4d7a)

```text
Worden gestraft met een geldboete van een tot vijfhonderd euro en/of een gevangenisstraf van één maand tot één jaar :
1° zij die krachtens dit decreet verrichte verificaties of onderzoeken van de Vlaamse Nutsregulator of van de Vlaamse Regering hinderen, weigeren de informatie te verstrekken die zij gehouden zijn mede te delen krachtens dit decreet, of bewust verkeerde of onvolledige informatie verstrekken;
2° zij die elektriciteit of aardgas leveren aan afnemers die aangesloten zijn op een distributienet of plaatselijk vervoernet van elektriciteit, zonder over een leveringsvergunning te beschikken;
3° ...
```

### flemish-energy-decree-2009 p-872740d7eda3b54a70223c28 (cited by lk-173306d3-0bd3-4950-8187-c0f8d78e4d7a)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.1.22, 2° tot en met 4°, en artikel 4/1.1.6, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar.
```

### flemish-energy-decree-2009 p-7dd6c2660428d5ab79081b82 (context by lk-173306d3-0bd3-4950-8187-c0f8d78e4d7a)

```text
De Vlaamse Nutsregulator legt de leverancier of de warmte- of koudeleverancier voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.3.2, 4°, of artikel 4/1.3.2, 4°, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar.
```

### flemish-energy-decree-2009 p-30005bc1234bcf7ec76f045a (context by lk-42054b22-e8e7-4a87-b6e5-5f5f63412ff6)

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

### flemish-energy-decree-2009 p-88fec79c126d4067b2ab0698 (cited by lk-42054b22-e8e7-4a87-b6e5-5f5f63412ff6)

```text
§ 1. Een netbeheerder en zijn werkmaatschappij mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren.
In afwijking van het eerste lid mogen de netbeheerders elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren als het gaat om volledig geïntegreerde netwerkcomponenten en de Vlaamse Nutsregulator zijn goedkeuring heeft verleend of als aan elk van de volgende voorwaarden is voldaan:
1° andere partijen, na een open, transparante en niet-discriminerende aanbestedingsprocedure, die de Vlaamse Nutsregulator toetst en goedkeurt, hebben geen recht verworven om dergelijke faciliteiten te bezitten, te ontwikkelen, te beheren of te exploiteren, of kunnen die diensten niet tegen redelijke kosten en binnen een redelijke termijn aanbieden;
2° dergelijke faciliteiten zijn nodig voor de netbeheerders om hun verplichtingen na te leven in het kader van een efficiënt, betrouwbaar en veilig beheer van het distributiesysteem, vermeld in titel IV van dit decreet. De faciliteiten worden niet gebruikt om elektriciteit op de elektriciteitsmarkten of op de markten voor lokaal congestiebeheer te kopen of te verkopen;
3° de Vlaamse Nutsregulator heeft de noodzaak van een dergelijke afwijking beoordeeld, heeft de aanbestedingsprocedure, waaronder de voorwaarden van die aanbestedingsprocedure, geëvalueerd en heeft zijn goedkeuring verleend.
De Vlaamse Nutsregulator kan regels of inkoopbepalingen opstellen voor de aanbestedingsprocedure om de billijkheid van de procedure te garanderen.
```

### flemish-energy-decree-2009 p-94fc74ad615e1ffd5babb4de (context by lk-42054b22-e8e7-4a87-b6e5-5f5f63412ff6)

```text
§ 2. De Vlaamse Nutsregulator houdt regelmatig en minstens elke vijf jaar een openbare raadpleging over de bestaande elektriciteitsopslagfaciliteiten van de netbeheerder om de potentiële beschikbaarheid en belangstelling om in dergelijke faciliteiten te investeren, te evalueren. Als uit die openbare raadpleging blijkt dat derde partijen in staat zijn dergelijke installaties op een kosteneffectieve manier te bezitten, te ontwikkelen, te exploiteren of te beheren, ziet de Vlaamse Nutsregulator erop toe dat die activiteiten van de netbeheerders in dit verband binnen achttien maanden worden uitgefaseerd.
De Vlaamse Nutsregulator kan toestaan dat de netbeheerders een redelijke vergoeding ontvangen zodat ze de restwaarde van hun investering in die elektriciteitsopslagfaciliteiten kunnen terugverdienen.
Het eerste en het tweede lid zijn niet van toepassing op volledig geïntegreerde netwerkcomponenten of gedurende de gebruikelijke afschrijvingsperiode van nieuwe elektriciteitsopslagfaciliteiten als het over batterijen gaat waarbij een definitieve investeringsbeslissing vóór 4 juli 2019 is genomen, op voorwaarde dat dergelijke batterijopslagfaciliteiten aan al de volgende voorwaarden voldoen:
1° de batterijopslagfaciliteiten zijn uiterlijk twee jaar na de voormelde investeringsbeslissing met het netwerk verbonden;
2° de batterijopslagfaciliteiten zijn volledig in het distributiesysteem geïntegreerd;
3° de batterijopslagfaciliteiten worden uitsluitend gebruikt om de veiligheid van het netwerk reactief onmiddellijk te herstellen in geval van noodgevallen, als een dergelijke herstelmaatregel onmiddellijk van kracht wordt en wordt beëindigd zodra reguliere redispatching in staat is het probleem op te lossen;
4° de batterijopslagfaciliteiten worden niet gebruikt om elektriciteit te kopen of te verkopen op de elektriciteitsmarkt of de markt voor lokale congestie, met inbegrip van balanceringsmarkten.
```

### flemish-energy-decree-2009 p-ce2a8618d10b490e1e705739 (cited by lk-42054b22-e8e7-4a87-b6e5-5f5f63412ff6)

```text
§ 3. Paragraaf 1 is niet van toepassing op elektriciteitsopslagfaciliteiten die gebruikt worden in het kader van het energiebeheer van de eigen gebouwen.
```

### flemish-energy-decree-2009 p-9e22097e8a1db1e4a06f7140 (context by lk-42054b22-e8e7-4a87-b6e5-5f5f63412ff6)

```text
De activiteiten inzake databeheer op het distributienet omvatten volgende taken:
1° het af- en uitlezen van de digitale, elektronische en analoge meters en tellers op de toegangspunten van het distributienet voor:
a) allocatie, reconciliatie en facturatie in het kader van de aankoop en verkoop van elektriciteit en aardgas;
b) het aanbieden van energiediensten door een derde na expliciete en geïnformeerde toestemming van de afnemer;
c) netbeheer en operationele veiligheid;
d) verrekeningen die gepaard gaan met peer-to-peerhandel van de hoeveelheden groene stroom door één actieve afnemer aan één andere actieve afnemer en met energiedelen door actieve afnemers, energiegemeenschappen van burgers of hernieuwbare-energiegemeenschappen;
e) verrekeningen van de verkoop van groene stroom conform artikel 7.2.3;
2° het beheren van het toegangsregister;
3° het beheren, verwerken, beveiligen en bewaren van de technische, relationele en meetgegevens met betrekking tot de toegangspunten van het distributienet, en het instaan voor de waarachtigheid en nauwkeurigheid ervan;
4° de bepaling en de validatie van de injectie en de afname van de producenten en afnemers die aangesloten zijn op het distributienet;
5° het verstrekken van de nodige gegevens aan andere netbeheerders, de transmissienetbeheerder, de vervoeronderneming en de beheerder van het plaatselijk vervoernet in het kader van netbeheer en operationele veiligheid;
6° het faciliteren van de ontwikkeling van innovatieve diensten en producten als dat conform de regelgeving met betrekking tot de verwerking van persoonsgegevens is;
7° het verstrekken van de nodige gegevens aan de producenten, de evenwichtsverantwoordelijken, de bevrachters, de tussenpersonen, de leveranciers, de beheerder van het plaatselijk vervoernet, de transmissienetbeheerder, de aanbieders van energiediensten, de ESCO's, de aggregatoren, de deelnemers aan flexibiliteit, de dienstverleners van flexibiliteit, de aanvragers van flexibiliteit, energiegemeenschappen van burgers of hernieuwbare-energiegemeenschappen, de afnemers en de Vlaamse Nutsregulator, voor het vervullen van hun taken of om de energiemarkt te faciliteren en dit op een evenwaardige manier;
8° het verstrekken van de nodige gegevens aan overheden voor het uitoefenen van hun taak;
9° het verstrekken van geanonimiseerde gegevens voor wetenschappelijk onderzoek;
10° het verzamelen, berekenen, verwerken en bezorgen aan de betrokken marktpartijen, in overleg met de transmissienetbeheerder waar dat van toepassing is, van de informatie die nodig is om het flexibiliteitsvolume, het geleverde flexibiliteitsvolume per toegangspunt of allocatiepunt en de referentiecurve van het elektriciteitsafnameen injectieprofiel te berekenen conform de regels die voor de betrokken flexibiliteitsdienst of ondersteunende dienst worden bepaald, voor:
a) de valorisatie van de flexibiliteit die een energieoverdracht met zich meebrengt;
b) een gereguleerd product van een elektriciteitsdistributienetbeheerder;
c) de transmissienetbeheerder als hij dat nodig heeft;
11° het beheer van het flexibiliteitstoegangsregister;
```

### flemish-energy-decree-2009 p-2b29d20d97477736145639b0 (context by lk-4f6c37ab-3c88-407a-b5f1-b590bca0a0a9)

```text
§ 3. ...
```

### flemish-energy-decree-2009 p-07fa902181525814c8368ecc (cited by lk-4f6c37ab-3c88-407a-b5f1-b590bca0a0a9)

```text
Een netbeheerder en zijn werkmaatschappij ondernemen geen activiteiten inzake het aanbieden van commerciële energiediensten of het optreden als aggregator, deelnemer aan flexibiliteit of dienstverlener van flexibiliteit.
Niettegenstaande het eerste lid kan de netbeheerder of zijn werkmaatschappij tot uiterlijk 31 december 2024 diensten aanbieden aan aandeelhouders/vennoten of op grond van een openbaredienstverplichting die door dit decreet en zijn uitvoeringsbesluiten worden opgelegd, of die voortvloeien uit de gunning van overheidsopdrachten, uitgeschreven door een andere aanbestedende overheid dan de overheden die aandeelhouder/vennoot zijn en voor zover die gunning betrekking heeft op energiediensten die rechtstreeks ten gunste komen van die aandeelhouders/vennoten. De netbeheerder of zijn werkmaatschappij kan de uitvoering van de voormelde diensten die uiterlijk op 31 december 2024 al zijn opgestart, voortzetten tot uiterlijk 31 december 2027.
```

### flemish-energy-decree-2009 p-9cf7c27407ac959b449ec1cb (context by lk-4f6c37ab-3c88-407a-b5f1-b590bca0a0a9)

```text
Met behoud van de toepassing van artikel 4.1.8/1, tweede lid, en bij gebrek aan een beslissing van de Vlaamse Regering als vermeld in artikel 4.1.8/6, derde lid, kunnen de distributienetbeheerders en hun werkmaatschappij in afwijking van artikel 4.1.8/6, tweede en derde lid, nog andere activiteiten dan die, vermeld in artikel 4.1.8/6, eerste lid, verrichten tot en met 31 december 2024, op voorwaarde dat die activiteiten op het moment van de inwerkingtreding van deze bepaling al effectief worden uitgevoerd.
```

### flemish-energy-decree-2009 p-da126d8471f0f7e8063cfe64 (context by lk-901b0680-f62e-4e98-9479-5e774852118a)

```text
§ 1. De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit zijn verantwoordelijk voor de aankoop van producten en diensten, namelijk voor de aankoop van energie voor het dekken van netverliezen en niet-frequentiegerelateerde ondersteunende diensten, die nodig zijn voor een efficiënt, betrouwbaar en veilig beheer van het elektriciteitsdistributienet en plaatselijk vervoernet van elektriciteit, en stellen daarvoor de transparante, objectieve en niet-discriminerende regels op, in een transparant en participatief overleg met de transmissienetbeheerder en alle relevante marktdeelnemers. Die regels worden, na het voormelde overleg, ter goedkeuring voorgelegd aan de Vlaamse Nutsregulator.
De Vlaamse Nutsregulator stelt de voorwaarden, met inbegrip van de regels en voor de elektriciteitsdistributienetbeheerders ook de vergoedingen, voor het verstrekken van producten en diensten als vermeld in het eerste lid, aan elektriciteitsdistributie-netbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit vast op een niet-discriminerende en kostenreflectieve wijze. Voor de hoogte van de vergoeding gebeurt dat jaarlijks. Die voorwaarden worden bekendgemaakt op de website van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit.
```

### flemish-energy-decree-2009 p-5b2ff0d85e8ac90a0e800199 (cited by lk-901b0680-f62e-4e98-9479-5e774852118a)

```text
§ 2. Bij het verrichten van de taken, vermeld in paragraaf 1, kopen de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit de niet-frequentiegerelateerde ondersteunende diensten aan die nodig zijn voor hun net, volgens transparante, niet-discriminerende en marktgerichte procedures, tenzij de Vlaamse Nutsregulator van oordeel is dat de marktgebaseerde verlening van niet-frequentiegerelateerde ondersteunende diensten economisch niet efficiënt is en een afwijking heeft toegestaan. De Vlaamse Nutsregulator werkt de nadere regels in verband met die afwijking uit in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit.
De verplichting om niet-frequentiegerelateerde ondersteunende diensten in te kopen, is niet van toepassing op volledig geïntegreerde netwerkcomponenten. De Vlaamse Nutsregulator bepaalt in de technische reglementen waarvoor die vrijstelling niet geldt.
Bij de aankoop van de diensten, vermeld in het eerste lid, wordt de effectieve deelname gewaarborgd van alle marktdeelnemers, waaronder marktdeelnemers die energie uit hernieuwbare bronnen aanbieden, marktdeelnemers die aan vraagrespons en flexibiliteit doen, exploitanten van elektriciteitsopslagfaciliteiten, dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie doen.
De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit behandelen de dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie van vraagrespons doen, met inachtneming van hun technische mogelijkheden, niet-discriminerend ten opzichte van producenten bij het verrichten van de taken, vermeld in paragraaf 1.
```

### flemish-energy-decree-2009 p-ee5115caeb3a2707e85d85f3 (context by lk-901b0680-f62e-4e98-9479-5e774852118a)

```text
De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit stellen jaarlijks een rapport op over het vermogen, de opslagcapaciteit en het type van de elektriciteitsopslagfaciliteiten die aan het elektriciteitsdistributienet en aan het plaatselijk vervoernet van elektriciteit gekoppeld worden.
Het rapport wordt bekendgemaakt op de website van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit en ter informatie aan de Vlaamse Nutsregulator en de minister bezorgd.
De Vlaamse Regering bepaalt de timing voor de publicatie en het indienen van het rapport.
```

### flemish-energy-decree-2009 p-e0270784cce543d79d90ca1d (context by lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc)

```text
§ 1. In afwijking van artikel 4.1.17/4 kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit onder buitengewone omstandigheden de netgebruikers en de gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit verplichten om deel te nemen aan flexibiliteit. Deze situatie wordt gereserveerde technische flexibiliteit genoemd.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke categorieën van netgebruikers en gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit, het eerste lid van toepassing is.
Onder buitengewone omstandigheden als vermeld in het eerste lid, worden omstandigheden verstaan die geen onvoorziene uitzonderlijke netuitbatingsomstandigheden als vermeld in paragraaf 2 zijn en waarbij een redelijke en kosteneffectieve netinvestering niet mogelijk is in combinatie met een van de volgende situaties:
1° de aankoop van flexibiliteit is economisch niet efficiënt;
2° de aankoop van flexibiliteit leidt tot ernstige marktverstoringen;
3° de aankoop van flexibiliteit leidt tot meer lokale congestie binnen het dekkingsgebied van de netbeheerder.
De toepassing van gereserveerde technische flexibiliteit door de distributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit moet blijken uit de toepassing van de transparante, niet-discriminerende en eenduidige methodologie en de regels over buitengewone omstandigheden, vermeld in het eerste lid. Die regels worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit.
De elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit informeert de netgebruikers en de gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit als gereserveerde technische flexibiliteit wordt toegepast tijdig over de mogelijke impact op hun toegang tot het net. De Vlaamse Nutsregulator vermeldt in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit de procedure om de betrokkenen te informeren.
```

### flemish-energy-decree-2009 p-374ffb88b2e95241f1d431c2 (cited by lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc)

```text
§ 2. In geval van onvoorziene uitzonderlijke netuitbatingsomstandigheden en als alle commerciële middelen uitgeput zijn, tenzij de aankoop ervan economisch niet efficiënt is, kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet de modulatie van productie-installaties en elektriciteitsopslagfaciliteiten verplichten. Deze situatie wordt niet-gereserveerde technische flexibiliteit genoemd.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke productie-installaties en elektriciteitsopslagfaciliteiten het eerste lid van toepassing is.
De nadere regels over de onvoorziene uitzonderlijke netuitbatingsomstandigheden en de economische efficiëntie en de uitputting van de commerciële middelen, vermeld in het eerste lid, worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit.
```

### flemish-energy-decree-2009 p-c8c2f0873eb562fe4022f1b9 (context by lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc)

```text
§ 3. In geval van gereserveerde technische flexibiliteit ontvangen de netgebruiker en de gebruiker die op het plaatselijk vervoernet van elektriciteit aangesloten zijn, ten behoeve van de netbeheerder een kostenreflectieve en transparante compensatie. Deze compensatie kan enkel negatief zijn wanneer de onbalansimpact van de modulatie wordt geneutraliseerd in de perimeter van de balanceringsverantwoordelijke.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de berekeningswijzen voor de compensatie, vermeld in het eerste lid.
In geval van niet-gereserveerde technische flexibiliteit kunnen de netgebruiker en de gebruiker die aangesloten zijn op het plaatselijk vervoernet van elektriciteit, ten behoeve van de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit een kostenreflectieve en transparante compensatie ontvangen.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de situaties waarin een compensatie wordt verleend en de berekeningswijzen voor de compensatie, vermeld in het derde lid.
```

### flemish-energy-decree-2009 p-ec32637ea7b8e688ab9f41e9 (context by lk-9b0a3475-b25a-4a5a-8a6e-2d7905503328)

```text
De inkomsten die voortvloeien uit de opbrengst van de heffingen, vermeld in deze titel, worden rechtstreeks toegewezen aan het Energiefonds, vermeld in artikel 3.2.1.
```

### flemish-energy-decree-2009 p-45adfe90f56406d98a3744d5 (cited by lk-9b0a3475-b25a-4a5a-8a6e-2d7905503328)

```text
De jaarlijkse bezoldiging van de gedelegeerd bestuurder, de CEO en de leden van het managementcomité van de werkmaatschappij mag niet meer bedragen dan de jaarlijkse bezoldiging van de minister-president van de Vlaamse Regering. Hoofdstuk 5 van het decreet van 22 november 2013 betreffende deugdelijk bestuur in de Vlaamse publieke sector is op die functies van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-efec793f2579735bc0db2fe3 (context by lk-9b0a3475-b25a-4a5a-8a6e-2d7905503328)

```text
Elke elektriciteitsdistributienetbeheerder is ertoe gehouden om elke afnemer die elektriciteit koopt voor eigen huishoudelijk gebruik en niet voor commerciële of professionele activiteiten overeenkomstig de regels van het toepasselijke technisch reglement aan te sluiten op het elektriciteitsdistributienet als de afnemer die elektriciteit koopt voor eigen huishoudelijk gebruik en niet voor commerciële of professionele activiteiten erom vraagt, op voorwaarde dat :
a) de aanvrager bij nieuwbouw een geldige omgevingsvergunning voor stedenbouwkundige handelingen kan voorleggen;
b) een bestaande woning hoofdzakelijk vergund is of geacht wordt vergund te zijn.
```

### flemish-energy-decree-2009 p-19a95751910eb38ac8ff654e (context by lk-bc2f4d0b-a555-42cb-b28b-1e344b0ac86e)

```text
§1. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot 1 september 2023 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid. De distributienetbeheerders bezorgen de Vlaamse Nutsregulator uiterlijk op 1 september 2023 het bewijs dat ze voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid.
In afwijking van het eerste lid heeft een distributienetbeheerder tot 1 januari 2025 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, op voorwaarde dat hij voor 1 september 2023 aan de Vlaamse Nutsregulator het bewijs bezorgt dat het bevoegde orgaan de onomkeerbare beslissing heeft genomen om alle nodige rechtshandelingen te stellen die resulteren in de naleving van die voor- waarden.
De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder.
```

### flemish-energy-decree-2009 p-5a52e8c4d6ad2b4ab8bb5a16 (cited by lk-bc2f4d0b-a555-42cb-b28b-1e344b0ac86e)

```text
§2. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot wier werkingsgebied gemeenten behoren die worden samengevoegd tot een nieuwe gemeente als bedoeld in deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur maar die voorafgaand aan de samenvoeging tot verschillende distributienetbeheerders behoorden tot 1 januari van het tweede jaar volgende op de inwerkingtreding van die samenvoeging de tijd om opnieuw te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, waarbij onderling gebieden kunnen worden uitgewisseld.
De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder.
```

### flemish-energy-decree-2009 p-015ba4ef1d176127ac39f763 (context by lk-bc2f4d0b-a555-42cb-b28b-1e344b0ac86e)

```text
De Vlaamse Nutsregulator kan bepalen dat een elektriciteitsproductie-eenheid in gespecifieerde omstandigheden als een bestaande productie-eenheid, dan wel als een nieuwe productie-installatie wordt beschouwd in het kader van de Netcode betreffende eisen voor de aansluiting van elektriciteitsproducenten op het net, als bedoeld in verordening 2016/631/EU.
De Vlaamse Nutsregulator kan bepalen dat een distributiesysteem of een verbruikseenheid in gespecifieerde omstandigheden als bestaand, dan wel als nieuw wordt beschouwd in het kader van de Netcode voor aansluiting van verbruikers, als bedoeld in verordening 2016/1388/EU.
```

### flemish-energy-decree-2009 p-d8c556b93934b465a332278d (context by lk-e3b9289d-a1a8-4ed9-8ee8-44f62d0db4aa)

```text
Het tarief van de heffing, vermeld in artikel 14.3.1, bedraagt:
1° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op laagspanning: 53,83 euro per geïnjecteerd megawattuur;
2° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op middenspanning: 5,95 euro per geïnjecteerd megawattuur;
3° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op hoogspanning of in eilandwerking is: 0,36 euro per geïnjecteerd megawattuur.
Indien de afnemer, vermeld in het eerste lid, op diens eigen site echter aangesloten is op meerdere spanningsniveaus, dan wordt het tarief gehanteerd dat behoort tot het hoogste spanningsniveau waarop deze is aangesloten.
```

### flemish-energy-decree-2009 p-0752401d8da4c1c0861dd5d2 (cited by lk-e3b9289d-a1a8-4ed9-8ee8-44f62d0db4aa)

```text
§ 1. Vóór 1 april van het jaar dat volgt op het heffingsjaar, wordt de heffing in het kohier ingeschreven en uitvoerbaar verklaard door de ambtenaar die de Vlaamse Regering daarvoor heeft aangewezen.
De kohieren bevatten op straffe van nietigheid:
1° de naam van de heffingsplichtige;
2° de verwijzing naar dit decreet;
3° het heffingsjaar;
4° de berekening en het bedrag van de verschuldigde heffing;
5° de datum van uitvoerbaarverklaring;
6° de handtekening van de ambtenaar die ermee belast is het kohier uitvoerbaar te verklaren.
Ter uitvoering van het kohier worden de aanslagbiljetten naar de heffingsplichtigen gestuurd. Deze aanslagbiljetten bevatten:
1° de verzendingsdatum;
2° de datum van uitvoerbaarverklaring van het kohier;
3° het kohierartikel;
4° het heffingsjaar;
5° de grondslag van de belasting;
6° het te betalen bedrag en de berekeningswijze ervan;
7° de uiterste betaaldatum;
8° de termijn waarin de belastingschuldige bezwaar kan indienen, de benaming en het adres van de entiteit van de Vlaamse administratie die bevoegd is om het bezwaar te ontvangen, en de formaliteiten die daarbij moeten worden nageleefd.
De heffingsplichtige moet de heffing betalen binnen twee maanden nadat het aanslagbiljet is verzonden.
```

### flemish-energy-decree-2009 p-8855c8981be4759d9e9996f4 (context by lk-e3b9289d-a1a8-4ed9-8ee8-44f62d0db4aa)

```text
§ 2. Binnen een termijn van drie maanden nadat het aanslagbiljet is verzonden, kan de heffingsplichtige beroep aantekenen bij de Vlaamse Belastingdienst. Dat beroep vermeldt, op straffe van nietigheid, de naam van de heffingsplichtige, het kohiernummer, het heffingsjaar en de motieven van het beroep. De Vlaamse Regering bepaalt de nadere modaliteiten van dat administratief beroep.
De beslissing wordt schriftelijk meegedeeld en ze vermeldt de wijze waarop ertegen in rechte kan worden getreden. De beslissing is onherroepelijk als er geen vordering bij de rechtbank van eerste aanleg is ingesteld binnen de termijn, vermeld in artikel 1385undecies van het Gerechtelijk Wetboek.
```


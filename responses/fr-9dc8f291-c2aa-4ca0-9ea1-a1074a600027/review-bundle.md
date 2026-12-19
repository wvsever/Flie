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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at ecc749abe004ea6f27e926102a9ff53ab77c1fc2"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at ecc749abe004ea6f27e926102a9ff53ab77c1fc2"
 }
]
```

## lk-cb95beb0-e74b-4917-bfb7-d8d53a418926

- inputSha256: `85772c17bd4fa6b132728a06362dba895a9b734c74d79e3ff4fca2254ff8ac80`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-07fa902181525814c8368ecc (context), flemish-energy-decree-2009/p-9cf7c27407ac959b449ec1cb (cited), flemish-energy-decree-2009/p-dff95e214e92422782bc4f16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb95beb0-e74b-4917-bfb7-d8d53a418926","kind":"exception","title":"Historical transition for additional network operator activities","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9cf7c27407ac959b449ec1cb","versionId":"1481710","versionStart":"2023-09-04","quote":"Met behoud van de toepassing van artikel 4.1.8/1, tweede lid, en bij gebrek aan een beslissing van de Vlaamse Regering als vermeld in artikel 4.1.8/6, derde lid, kunnen de distributienetbeheerders en hun werkmaatschappij in afwijking van artikel 4.1.8/6, tweede en derde lid, nog andere activiteiten dan die, vermeld in artikel 4.1.8/6, eerste lid, verrichten tot en met 31 december 2024, op voorwaarde dat die activiteiten op het moment van de inwerkingtreding van deze bepaling al effectief worden uitgevoerd."}],"actor":{"text":"Distribution network operators and operating company","evidenceIds":["e1"]},"action":{"text":"May continue other specified activities in derogation from referenced restrictions during historical transition.","evidenceIds":["e1"]},"conditions":[{"text":"Activities already effectively performed at entry into force; no government decision under article 4.1.8/6 third paragraph; article 4.1.8/1 second paragraph preserved.","evidenceIds":["e1"]}],"timing":[{"text":"Until 31 December 2024 inclusive.","evidenceIds":["e1"]}],"limitations":["Article 15.3.4. Historical transition; not a current right to start or continue new activities.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52

- inputSha256: `f5a401a9e13497f636ac3c96ec57626957ddf580136b67be1fb98f71f6167fd7`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dcdfad86575b93c9e208b628 (context), flemish-energy-decree-2009/p-3a4205b9c286a75fcfcc540a (cited), flemish-energy-decree-2009/p-c90751201ba1784f477f062a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52","kind":"deadline","title":"Historical 2015 free electricity correction claim","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3a4205b9c286a75fcfcc540a","versionId":"1507471","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"Afnemers waarvan de gratis hoeveelheid elektriciteit nog niet werd toegekend voor het leveringsjaar 2015 en de afnemers waarvan de gratis hoeveelheid elektriciteit niet correct is toegekend op hun afrekeningsfactuur hebben nog steeds recht op de toekenning van de gratis hoeveelheid elektriciteit. Dit recht houdt op te bestaan indien de afnemer niet binnen een termijn van twee jaar na de afrekeningsfactuur waarop de gratis hoeveelheid elektriciteit normaal gezien moest toegekend worden, aan zijn leverancier kenbaar heeft gemaakt dat de toegekende gratis hoeveelheid elektriciteit op deze afrekeningsfactuur niet correct of niet toegekend is. In afwijking van artikel 6.1.1, tweede lid, zijn de kosten voor de levering van deze gratis elektriciteit ten laste van alle afnemers."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3a4205b9c286a75fcfcc540a","versionId":"1507471","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"De Vlaamse Nutsregulator ziet toe op de correcte naleving van deze overgangsbepaling."}],"actor":{"text":"Eligible customer and energy supplier","evidenceIds":["e1","e2"]},"action":{"text":"Correct missing or incorrect 2015 free electricity allocation if customer notified supplier within stated period; regulator supervises transition.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Missing or incorrect free electricity allocation for supply year 2015.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Right lapses without timely notification; costs borne by all customers.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within two years after settlement invoice on which allocation should have appeared.","evidenceIds":["e1","e2"]}],"limitations":["Article 15.3.5/8. assigned blocks 1–2. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-07fa902181525814c8368ecc (context by lk-cb95beb0-e74b-4917-bfb7-d8d53a418926)

```text
Een netbeheerder en zijn werkmaatschappij ondernemen geen activiteiten inzake het aanbieden van commerciële energiediensten of het optreden als aggregator, deelnemer aan flexibiliteit of dienstverlener van flexibiliteit.
Niettegenstaande het eerste lid kan de netbeheerder of zijn werkmaatschappij tot uiterlijk 31 december 2024 diensten aanbieden aan aandeelhouders/vennoten of op grond van een openbaredienstverplichting die door dit decreet en zijn uitvoeringsbesluiten worden opgelegd, of die voortvloeien uit de gunning van overheidsopdrachten, uitgeschreven door een andere aanbestedende overheid dan de overheden die aandeelhouder/vennoot zijn en voor zover die gunning betrekking heeft op energiediensten die rechtstreeks ten gunste komen van die aandeelhouders/vennoten. De netbeheerder of zijn werkmaatschappij kan de uitvoering van de voormelde diensten die uiterlijk op 31 december 2024 al zijn opgestart, voortzetten tot uiterlijk 31 december 2027.
```

### flemish-energy-decree-2009 p-9cf7c27407ac959b449ec1cb (cited by lk-cb95beb0-e74b-4917-bfb7-d8d53a418926)

```text
Met behoud van de toepassing van artikel 4.1.8/1, tweede lid, en bij gebrek aan een beslissing van de Vlaamse Regering als vermeld in artikel 4.1.8/6, derde lid, kunnen de distributienetbeheerders en hun werkmaatschappij in afwijking van artikel 4.1.8/6, tweede en derde lid, nog andere activiteiten dan die, vermeld in artikel 4.1.8/6, eerste lid, verrichten tot en met 31 december 2024, op voorwaarde dat die activiteiten op het moment van de inwerkingtreding van deze bepaling al effectief worden uitgevoerd.
```

### flemish-energy-decree-2009 p-dff95e214e92422782bc4f16 (context by lk-cb95beb0-e74b-4917-bfb7-d8d53a418926)

```text
De distributienetbeheerder is aan de netgebruiker die, conform artikel 4.1.22/2, eerste lid, 7°, om de plaatsing van een digitale meter heeft verzocht, een vergoeding verschuldigd van 100 euro bij overschrijding van de termijn, vastgesteld door de Vlaamse Regering, conform artikel 4.1.22/2, vierde lid, voor het plaatsen van de digitale meter.
```

### flemish-energy-decree-2009 p-dcdfad86575b93c9e208b628 (context by lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52)

```text
Elke beheerder van een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder en dat geen op 1 juli 2011 bestaande directe lijn of directe leiding is, moet zich conformeren aan de bepalingen van dit decreet door, naargelang het geval :
1° het voldoen aan de bepalingen van artikelen 4.7.2 en 4.7.3, als het net een toegelaten privédistributienet betreft, als vermeld in artikel 4.7.1, § 2;
2° de overdracht van het beheer van het distributienet aan de distributienetbeheerder, als het net een niet-toegelaten privédistributienet betreft, binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer, zijn rechten wil uitoefenen;
3° het melden als gesloten distributienet overeenkomstig artikel 15.3.5/1 en het voldoen aan de bepalingen van artikelen 4.6.2 tot en met 4.6.9, waarbij de artikelen 4.6.3, 8° tot en met 12°, 4.6.8 en 4.6.9 slechts van toepassing zijn binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer zijn rechten wil uitoefenen.
```

### flemish-energy-decree-2009 p-3a4205b9c286a75fcfcc540a (cited by lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52)

```text
Afnemers waarvan de gratis hoeveelheid elektriciteit nog niet werd toegekend voor het leveringsjaar 2015 en de afnemers waarvan de gratis hoeveelheid elektriciteit niet correct is toegekend op hun afrekeningsfactuur hebben nog steeds recht op de toekenning van de gratis hoeveelheid elektriciteit. Dit recht houdt op te bestaan indien de afnemer niet binnen een termijn van twee jaar na de afrekeningsfactuur waarop de gratis hoeveelheid elektriciteit normaal gezien moest toegekend worden, aan zijn leverancier kenbaar heeft gemaakt dat de toegekende gratis hoeveelheid elektriciteit op deze afrekeningsfactuur niet correct of niet toegekend is. In afwijking van artikel 6.1.1, tweede lid, zijn de kosten voor de levering van deze gratis elektriciteit ten laste van alle afnemers.
De Vlaamse Nutsregulator ziet toe op de correcte naleving van deze overgangsbepaling.
```

### flemish-energy-decree-2009 p-c90751201ba1784f477f062a (context by lk-f41ed761-a236-4da5-8acb-6e9ccdd69c52)

```text
Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, en die op de dag van de inwerkingtreding van dit artikel niet definitief waren, loopt een nieuwe beroepstermijn van 30 dagen vanaf diezelfde dag.
```


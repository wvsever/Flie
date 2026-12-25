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
  "seconds": 16.4,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 }
]
```

## lk-00d2dad5-9d42-4fd1-aafa-a7dca7c49b0d

- inputSha256: `3962eb38b1e5489acd92176d44e2bcdb69180a9d82581de404839e5891e07997`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0d6b83ab9b1648295339d474 (context), flemish-vlarem-ii-1995/p-00d2dad59d42dfd1eafaa7dc (cited), flemish-vlarem-ii-1995/p-c2ca2bb2b687b1228c3b0499 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00d2dad5-9d42-4fd1-aafa-a7dca7c49b0d","kind":"deadline","title":"Groundwater abstraction five-year reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-00d2dad59d42dfd1eafaa7dc","versionStart":"2008-05-21","quote":"De exploitant van een grondwaterwinning, bedoeld in subrubriek 53.7 van de indelingslijst, maakt per periode van vijf jaren een rapport op met de volgende inhoud:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-00d2dad59d42dfd1eafaa7dc","versionStart":"2008-05-21","quote":"1° de beschrijving van de evolutie van de opgepompte debieten en overeenkomstige peilen in de productieputten en de peilputten over de afgelopen periode (ev. weergegeven in tijdsreeksen) alsook een evaluatie hiervan;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-00d2dad59d42dfd1eafaa7dc","versionStart":"2008-05-21","quote":"2° de beschrijving van de eventuele mogelijke vastgestelde invloeden op de bovengrondse eigendommen, zowel wat betreft stabiliteit van de grond als de mogelijke invloed op gewassen en het natuurlijk milieu;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-00d2dad59d42dfd1eafaa7dc","versionStart":"2008-05-21","quote":"3° bij grondwaterwinningen met vijf peilputten en meer, twee stijghoogtekaarten respectievelijk in de aangepompte watervoerende laag en de freatische watervoerende laag van de omgeving, opgemaakt op basis van de reële metingen, één met de hoogste en één met de laagste gemeten grondwaterstand."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-00d2dad59d42dfd1eafaa7dc","versionStart":"2008-05-21","quote":"De exploitant bezorgt een kopie van dit rapport aan de vergunningverlenende overheid alsook aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater."}],"actor":{"text":"Operator of groundwater abstraction listed under subheading 53.7","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Prepare a report covering abstraction flows and levels, their evaluation and observed effects on surface property, soil stability, crops and environment; send copies to permitting authority and VMM groundwater division.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For abstractions with at least five monitoring wells the report also calls for head maps based on actual measurements.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Every five years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-02d6e8b8-c0f9-4d5b-a19c-4436a7c49b1e

- inputSha256: `ac7d5a0a1a3f22d1d2cc51a4fee6add9c05227ea864deab047cfdc8d51c4b6af`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ae3701476f7e79e5faa5231a (context), flemish-vlarem-ii-1995/p-02d6e8b8c0f9bd5b919c4436 (cited), flemish-vlarem-ii-1995/p-d2a5e9be407513beec617d45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-02d6e8b8-c0f9-4d5b-a19c-4436a7c49b1e","kind":"prohibition","title":"Class 2 model aircraft operating hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-02d6e8b8c0f9bd5b919c4436","versionStart":"2009-03-01","quote":"Onverminderd de bepalingen van hoofdstuk 4.5 zijn alle in de tweede klasse ingedeelde activiteiten met modelvliegtuigen verboden vanaf 19 uur tot 7 uur."}],"actor":{"text":"Party undertaking class 2 model aircraft activities","evidenceIds":["e1"]},"action":{"text":"Do not perform the classified activities during the prohibited hours.","evidenceIds":["e1"]},"conditions":[{"text":"Without prejudice to chapter 4.5.","evidenceIds":["e1"]}],"timing":[{"text":"From 19:00 to 07:00.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-05b66646-67a3-46df-abce-17d5a7c49b1a

- inputSha256: `15c593c52a7d0670b5e79490cc31277c94e550c70a7b10019e9b77c83c539560`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-424e323952cb179ee04067eb (context), flemish-vlarem-ii-1995/p-05b6664667a3b6df1bce17d5 (cited), flemish-vlarem-ii-1995/p-cf0c07a9560fb3bce05a24d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05b66646-67a3-46df-abce-17d5a7c49b1a","kind":"prohibition","title":"Verge and nature-area clippings acceptance restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05b6664667a3b6df1bce17d5","versionStart":"2009-03-01","quote":"In de inrichting mag uitsluitend maaisel afkomstig van het beheer van bermen en natuurgebieden worden aanvaard."}],"actor":{"text":"Facility in the scope of article 5.2.2.3bis.3","evidenceIds":["e1"]},"action":{"text":"Accept only clippings from management of verges and nature areas.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-06108d05-439a-49ec-a8b4-557ba7c49b00

- inputSha256: `86baab860b5a45303f592285caa4d9db4df10438d3d41d0db2e3a99a44d04ed8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (context), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (cited), flemish-vlarem-ii-1995/p-0526ab84272b6643dc045a96 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06108d05-439a-49ec-a8b4-557ba7c49b00","kind":"obligation","title":"Separate storage and limited processing of collected bonded asbestos waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06108d05439a19ec28b4557b","versionStart":"2006-08-01","quote":"Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen."}],"actor":{"text":"Operator handling collected bonded asbestos-containing construction and demolition waste","evidenceIds":["e1"]},"action":{"text":"Store collected bonded asbestos waste separately; do not process it except sorting; prevent asbestos fibre dispersion.","evidenceIds":["e1"]},"conditions":[{"text":"Collected asbestos cement or other waste containing asbestos in bonded form.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately."]}
```

## lk-09caff0e-076e-4cc5-aebe-028ca7c49b07

- inputSha256: `d7a6f5952f202370b6bc81f42983c0b518c66006a87e6d869653224dc76c8567`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6e25512e09a647ef3cbf6ef2 (context), flemish-vlarem-ii-1995/p-09caff0e076eecc56ebe028c (cited), flemish-vlarem-ii-1995/p-789cb4cd0ac94ee33d23d38e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09caff0e-076e-4cc5-aebe-028ca7c49b07","kind":"obligation","title":"Permanent bathing water reporting point","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-09caff0e076eecc56ebe028c","versionStart":"2008-05-15","quote":"Met behoud van de toepassing van de procedure vermeld in artikel 2.3.7.2.2, richt de Vlaamse Milieumaatschappij een permanent meldpunt op. Via dat meldpunt kan het publiek met alle mogelijke communicatiemiddelen voorstellen, opmerkingen of klachten formuleren over de toestand van de zwemwaterkwaliteit."}],"actor":{"text":"Flemish Environment Agency (VMM)","evidenceIds":["e1"]},"action":{"text":"Establish a permanent public reporting point for proposals, comments and complaints about bathing water quality.","evidenceIds":["e1"]},"conditions":[{"text":"Without prejudice to the procedure in article 2.3.7.2.2.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b

- inputSha256: `ededafade28052fc748aa0d575e338341ca8ddb3003ec27eb3cba4051b8efe08`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (context), flemish-vlarem-ii-1995/p-0b8820aec7f0019b8e77124b (cited), flemish-vlarem-ii-1995/p-f690caeffafc9e38df7d4dfd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b","kind":"obligation","title":"Archived underground waste facility risk assessment phases","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b8820aec7f0019b8e77124b","versionStart":"2006-08-01","quote":"Uitvoering van de risicobeoordeling van de installatie dient te geschieden voor zowel de operationele als de postoperationele fase. Op grond van deze beoordelingen is het mogelijk de vereiste beheersings- en veiligheidsmaatregelen vast te stellen en de aanvaardingscriteria te formuleren."}],"actor":{"text":"Party assessing the referenced underground disposal facility","evidenceIds":["e1"]},"action":{"text":"Assess risk for both operational and post-operational phases to identify management and safety measures and acceptance criteria.","evidenceIds":["e1"]},"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Technical annex passage with inherited article label; exact annex and scope require original-source verification."]}
```

## lk-0d6b83ab-9b16-4829-a339-d474c9e62d08

- inputSha256: `4ac0b8647b2e575ddeee69db06fe2b84044099084fce888641857c4bd3b3c046`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4b96071522356b4d5a5d6789 (context), flemish-vlarem-ii-1995/p-0d6b83ab9b1648295339d474 (cited), flemish-vlarem-ii-1995/p-00d2dad59d42dfd1eafaa7dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d6b83ab-9b16-4829-a339-d474c9e62d08","kind":"deadline","title":"Landfill guarantee enforcement notice and response","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0d6b83ab9b1648295339d474","versionStart":"2008-05-21","quote":"Op gemotiveerd verzoek van de toezichthoudende overheid houdende vaststelling van niet naleving van de vergun­ningsvoorwaarden of op basis van eigen vaststel­lingen stelt de Openbare Vlaamse Afvalstoffenmaat­schappij met een aangete­kend schrijven de exploitant in gebreke. In de inge­brekstelling wordt vermeld welke maatregelen van de exploitant worden verwacht alsmede de termijn voor uitvoering ervan. Een afschrift van de ingebrekestel­ling wordt aangete­kend bezorgd aan de verstrekker van de financiële zeker­heid."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0d6b83ab9b1648295339d474","versionStart":"2008-05-21","quote":"Indien de exploitant zich binnen een termijn van één maand niet schriftelijk engageert voor een stipte uit­voering van de gevraagde maatregelen of indien de exploitant zich naderhand niet aan die stipte uitvoe­ring houdt, beslist de Openbare Vlaamse Afvalstoffenmaat­schappij tot ambtshalve uitvoering van de nodige maatregelen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0d6b83ab9b1648295339d474","versionStart":"2008-05-21","quote":"De beslissing tot ambtshalve uitvoering wordt per aangetekend schrijven meegedeeld aan de exploitant van de stortplaats alsmede aan de verstrekker van de finan­ciële zekerheid en aan de toezichthoudende overheid."}],"actor":{"text":"OVAM and landfill operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"OVAM sends registered default notice specifying measures and deadline and copies guarantee provider; if operator fails to commit in writing or later fails to adhere, OVAM decides on execution ex officio and notifies the stated parties.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Written commitment within one month.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-0e6d832e-1b3f-49f7-adf3-c6c4c9e62d10

- inputSha256: `54881e136c01332709307cc62845420e38e8d381b96b33bc8d3275bb141a09bf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-783ef937ceb5564dc2b2c54b (context), flemish-vlarem-ii-1995/p-0e6d832e1b3f19f7fdf3c6c4 (cited), flemish-vlarem-ii-1995/p-82289a705bd600c29446d272 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e6d832e-1b3f-49f7-adf3-c6c4c9e62d10","kind":"definition","title":"Composting subdepartment scope","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e6d832e1b3f19f7fdf3c6c4","versionStart":"2009-03-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen, vermeld in de subrubrieken 2.2.3, a), b) en c) van de indelingslijst."}],"actor":{"text":"Party classifying waste processing facilities","evidenceIds":["e1"]},"action":{"text":"Subdepartment applies to facilities under classification headings 2.2.3(a), (b) and (c).","evidenceIds":["e1"]},"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-45146358-23e0-40cc-ad6a-a7ae8603c83e

- inputSha256: `ddcb53eba1bf44b56484bdbb283ebfea3bbff905bf6cb1f3790bf4c0ed2aa219`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-1f66fb89900e310db76464ab (context), flemish-rainwater-decree-2023/p-74c699d55b97d636f784c199 (cited), flemish-rainwater-decree-2023/p-85c7c8de13fcf7dbe9bfb1d7 (context), flemish-rainwater-decree-2023/p-10df3a5c3d9334df2a754865 (context), flemish-rainwater-decree-2023/p-56e2e3be5445b3e86ee7e848 (cited), flemish-rainwater-decree-2023/p-c4c217994722083135499f52 (cited), flemish-rainwater-decree-2023/p-0e2b826da31c506156d875fb (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (context), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45146358-23e0-40cc-ad6a-a7ae8603c83e","kind":"reference","title":"Rainwater Regulation 2023, explanatory report on art. 2, 11° (permeable paving): per the non-binding report, paving of permeable materials such as permeable pavers, permeable concrete and gravel (steenslag) can count as permeable paving, and a permeable foundation and sub-foundation are not required; the slope limit below which permeable paving is left out of the draining surface was raised from 0.5% in the draft to 2%, steeper permeable paving needs extra measures, and the permitting authority may refuse gravel at locations with very heavy loads","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-74c699d55b97d636f784c199","quote":"11° waterdoorlatende verharding: een verharding die is uitgevoerd met waterdoorlatende materialen, in voorkomend geval geplaatst op een waterdoorlatende funderingslaag en onderfunderingslaag;"},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-56e2e3be5445b3e86ee7e848","quote":"Dit zijn verhardingen die zijn uitgevoerd met waterdoorlatende materialen, zoals waterpasserende stenen, waterdoorlatend beton, ... in voorkomend geval geplaatst op een waterdoorlatende funderingslaag en een waterdoorlatende onderfunderingslaag waar het water gebufferd wordt.\nZo kan steenslagverharding vallen onder verharding die met waterdoorlatende materialen is uitgevoerd. De aanwezigheid van een funderingslaag en onderfunderingslaag (die eveneens waterdoorlatend dient te zijn) is niet verplicht."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-56e2e3be5445b3e86ee7e848","quote":"Wel brengen we dit van 0.5% (wat volgens meerdere inspraakreacties vrij onrealistisch is aangezien elke oprit of verharding wel een bepaalde hellingsgraad heeft) naar 2%."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c4c217994722083135499f52","quote":"Er kan dus perfect gewerkt worden met waterdoorlatende verhardingen met hogere hellingspercentages, mits het respecteren van een correcte uitvoeringswijze."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c4c217994722083135499f52","quote":"Bovendien kan de vergunningverlenende overheid in concrete gevallen alsnog beslissen geen steenslag toe te staan op locaties met zeer zware belastingen (zoals frequent vrachtwagenverkeer)."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."}],"actor":{"text":"Paving contractor or applicant laying permeable paving.","evidenceIds":["e1"]},"action":{"text":"Per the report, gravel paving can count as permeable paving and a permeable foundation is not required; permeable paving with a slope below 2% is left out of the draining surface.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Steeper permeable paving needs a correct execution method, to be set out in a technical background document.","evidenceIds":["e4"]}],"exceptions":[{"text":"The permitting authority may refuse gravel at locations with very heavy loads such as frequent lorry traffic.","evidenceIds":["e5"]}],"quantities":[{"text":"2% slope (raised from 0.5% in the draft).","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","The binding 2% rule is in art. 8 § 2, 1°, a) (assigned to another batch); this proposition records the report's explanation of the definition only. The report's CIW guidance values (330 m³/ha, 5.4 × 10^-5 m/s) are recommendations and are not recorded as rules.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-10-02","evidenceIds":["e6","e1"],"note":"Start of the Rainwater Regulation of 10 February 2023 (Art. 22), whose definition of permeable paving in Art. 2, 11° the report explains. The report is not law and has no start of its own. Files lodged before that day are not covered (Art. 21); on public domain the obligations apply only to permit applications from 7 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d

- inputSha256: `90247fa7289f1a3f2a39f4f8591efaa5178a4bb1fd5b6cf2fda5b1d3ce5806d2`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-641c0b256ecdd9d03acdab91 (cited), flemish-rainwater-decree-2023/p-984a8ea5d8c4c9b46133884a (cited), flemish-rainwater-decree-2023/p-b09ec17a05dacada80469ba9 (context), flemish-rainwater-decree-2023/p-91c8bfc5127ad0734c6b1e24 (context), flemish-rainwater-decree-2023/p-c80f7293c32cac4ca86e5134 (context), flemish-rainwater-decree-2023/p-b966857a560e7c6807187f90 (cited), flemish-rainwater-decree-2023/p-5a6d41f43628ca1f7ebce54c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d","kind":"threshold","title":"Rainwater Regulation 2023 art. 7 § 1 (in force from 2 October 2023): new building, rebuilding, renovation with drainage works or extension of a building with one dwelling requires one or more rainwater tanks of at least 5,000 litres for a horizontal roof area below 80 m², 7,500 litres from 80 to below 120 m², 10,000 litres from 120 to below 200 m², and from 200 m² at least 100 litres per m² unless the application shows the use possibilities are out of proportion; no extra tank is required for rebuilding, renovation or extension when a tank already serves the existing building","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-984a8ea5d8c4c9b46133884a","quote":"§1. Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, dat een woongelegenheid bevat, is de plaatsing van een of meer hemelwaterputten verplicht."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-984a8ea5d8c4c9b46133884a","quote":"1° bij een horizontale dakoppervlakte kleiner dan 80 vierkante meter: 5000 liter;\n2° bij een horizontale dakoppervlakte vanaf 80 vierkante meter, maar kleiner dan 120 vierkante meter: 7500 liter;\n3° bij een horizontale dakoppervlakte vanaf 120 vierkante meter, maar kleiner dan 200 vierkante meter: 10.000 liter;\n4° bij een horizontale dakoppervlakte vanaf 200 vierkante meter: minimaal 100 liter per vierkante meter horizontale dakoppervlakte tenzij uit de aanvraag blijkt dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-984a8ea5d8c4c9b46133884a","quote":"Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput niet verplicht."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-641c0b256ecdd9d03acdab91","quote":"Artikel 7. ( 02/10/2023 - ... )"},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-b966857a560e7c6807187f90","quote":"- alle gebouwen, zodra ze juist 1 woongelegenheid bevatten. Dus ook op een groot gebouw met een inpandige conciërgewoning. ( § 1)"}],"actor":{"text":"Builder or renovator of a building containing one dwelling (per the report, any building with exactly one dwelling, such as a large building with a caretaker's flat).","evidenceIds":["e1","e5"]},"action":{"text":"Installs one or more rainwater tanks of at least the volume set by the horizontal roof area.","evidenceIds":["e1","e2"]},"conditions":[{"text":"New building, rebuilding, renovation with drainage works, or extension.","evidenceIds":["e1"]}],"exceptions":[{"text":"No additional tank is required for rebuilding, renovation with drainage works or extension if a tank already exists for the existing building.","evidenceIds":["e3"]},{"text":"From 200 m² the 100 l/m² minimum yields if the application shows the use possibilities are out of proportion.","evidenceIds":["e2"]}],"timing":[{"text":"Article version from 2 October 2023.","evidenceIds":["e4"]}],"quantities":[{"text":"5,000 l (< 80 m²), 7,500 l (80 to < 120 m²), 10,000 l (120 to < 200 m²), 100 l/m² (≥ 200 m²).","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","Art. 7 § 7 defines existing buildings or covered constructions for this article as mainly permitted or deemed permitted ones built at the time of the application (or, for exempt works, at their start); § 4 (pump installation, supply pipes to toilets, washing machine and garden) and §§ 5-6 (green roofs, calculation of the surface) are in another batch and were only read as context.","A renovation or installation company could record the installed tank volume and roof area per job as its own delivery record; whether the building's permit or regulation is met is for the client and the permitting authority.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-0d6b83ab9b1648295339d474 (cited by lk-00d2dad5-9d42-4fd1-aafa-a7dca7c49b0d, lk-0d6b83ab-9b16-4829-a339-d474c9e62d08)

```text
ART. 5.2.4.7.2. (vanaf 2008-05-21)
De Openbare Vlaamse Afvalstoffenmaat­schappij kan op volgende wijze aan­spraak maken op een gestelde financiële zeker­heid:
Op gemotiveerd verzoek van de toezichthoudende overheid houdende vaststelling van niet naleving van de vergun­ningsvoorwaarden of op basis van eigen vaststel­lingen stelt de Openbare Vlaamse Afvalstoffenmaat­schappij met een aangete­kend schrijven de exploitant in gebreke. In de inge­brekstelling wordt vermeld welke maatregelen van de exploitant worden verwacht alsmede de termijn voor uitvoering ervan. Een afschrift van de ingebrekestel­ling wordt aangete­kend bezorgd aan de verstrekker van de financiële zeker­heid.
Indien de exploitant zich binnen een termijn van één maand niet schriftelijk engageert voor een stipte uit­voering van de gevraagde maatregelen of indien de exploitant zich naderhand niet aan die stipte uitvoe­ring houdt, beslist de Openbare Vlaamse Afvalstoffenmaat­schappij tot ambtshalve uitvoering van de nodige maatregelen.
De beslissing tot ambtshalve uitvoering wordt per aangetekend schrijven meegedeeld aan de exploitant van de stortplaats alsmede aan de verstrekker van de finan­ciële zekerheid en aan de toezichthoudende overheid.
Voor de aanvang van de uitvoering van de nodige maatregelen bezorgt de Openbare Vlaamse Afvalstoffenmaat­schappij het goedgekeurde bestek met inbegrip van de prijsraming inclusief de planning voor uitvoering en financiering van de wer­ken aan de verstrekker van de financiële zekerheid. De verstrekker van de financiële zekerheid staat in voor de betaling van de door de Openbare Vlaamse Afvalstoffenmaat­schappij voorgeleg­de factu­ren en draagt de verantwoordelijkheid voor de betaling ervan.
```

### flemish-vlarem-ii-1995 p-00d2dad59d42dfd1eafaa7dc (cited by lk-00d2dad5-9d42-4fd1-aafa-a7dca7c49b0d, lk-0d6b83ab-9b16-4829-a339-d474c9e62d08)

```text
ART. 5.53.6.3.2. (vanaf 2008-05-21)
De exploitant van een grondwaterwinning, bedoeld in subrubriek 53.7 van de indelingslijst, maakt per periode van vijf jaren een rapport op met de volgende inhoud:
1° de beschrijving van de evolutie van de opgepompte debieten en overeenkomstige peilen in de productieputten en de peilputten over de afgelopen periode (ev. weergegeven in tijdsreeksen) alsook een evaluatie hiervan;
2° de beschrijving van de eventuele mogelijke vastgestelde invloeden op de bovengrondse eigendommen, zowel wat betreft stabiliteit van de grond als de mogelijke invloed op gewassen en het natuurlijk milieu;
3° bij grondwaterwinningen met vijf peilputten en meer, twee stijghoogtekaarten respectievelijk in de aangepompte watervoerende laag en de freatische watervoerende laag van de omgeving, opgemaakt op basis van de reële metingen, één met de hoogste en één met de laagste gemeten grondwaterstand.
De exploitant bezorgt een kopie van dit rapport aan de vergunningverlenende overheid alsook aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater.
```

### flemish-vlarem-ii-1995 p-c2ca2bb2b687b1228c3b0499 (context by lk-00d2dad5-9d42-4fd1-aafa-a7dca7c49b0d)

```text
ART. 2.3.6.4. (vanaf 2008-08-01)
De sanering van het collectief te optimaliseren buitengebied gebeurt door middel van een gescheiden stelsel en binnen de timing zoals die in het uitvoeringsplan is bepaald.
Bij aanleg en heraanleg van een openbare riolering, ongeacht het gebied, moet een gescheiden stelsel worden aangelegd, tenzij anders bepaald in het uitvoeringsplan.
```

### flemish-vlarem-ii-1995 p-ae3701476f7e79e5faa5231a (context by lk-02d6e8b8-c0f9-4d5b-a19c-4436a7c49b1e)

```text
ART. 5.18.3.1. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-02d6e8b8c0f9bd5b919c4436 (cited by lk-02d6e8b8-c0f9-4d5b-a19c-4436a7c49b1e)

```text
ART. 5.32.6.2. (vanaf 2009-03-01)
Onverminderd de bepalingen van hoofdstuk 4.5 zijn alle in de tweede klasse ingedeelde activiteiten met modelvliegtuigen verboden vanaf 19 uur tot 7 uur.
```

### flemish-vlarem-ii-1995 p-d2a5e9be407513beec617d45 (context by lk-02d6e8b8-c0f9-4d5b-a19c-4436a7c49b1e)

```text
ART. 5.41.1.5. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-424e323952cb179ee04067eb (context by lk-05b66646-67a3-46df-abce-17d5a7c49b1a)

```text
ART. 5.2.2.3bis. 2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-vlarem-ii-1995 p-05b6664667a3b6df1bce17d5 (cited by lk-05b66646-67a3-46df-abce-17d5a7c49b1a)

```text
ART. 5.2.2.3bis. 3. (vanaf 2009-03-01)
In de inrichting mag uitsluitend maaisel afkomstig van het beheer van bermen en natuurgebieden worden aanvaard.
```

### flemish-vlarem-ii-1995 p-cf0c07a9560fb3bce05a24d2 (context by lk-05b66646-67a3-46df-abce-17d5a7c49b1a)

```text
ART. 5.2.2.3bis. 5. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-12bff5a63d0fd68cf8154a56 (context by lk-06108d05-439a-49ec-a8b4-557ba7c49b00)

```text
ART. 2.7.1.2. (vanaf 2006-08-01)
Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven.
Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1.
```

### flemish-vlarem-ii-1995 p-06108d05439a19ec28b4557b (cited by lk-06108d05-439a-49ec-a8b4-557ba7c49b00)

```text
ART. 5.2.2.4.3. (vanaf 2006-08-01)
Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

### flemish-vlarem-ii-1995 p-0526ab84272b6643dc045a96 (context by lk-06108d05-439a-49ec-a8b4-557ba7c49b00)

```text
ART. 5.2.4.1.1. (vanaf 2006-08-01)
```

### flemish-vlarem-ii-1995 p-6e25512e09a647ef3cbf6ef2 (context by lk-09caff0e-076e-4cc5-aebe-028ca7c49b07)

```text
ART. 2.3.7.6.1. (vanaf 2008-05-15)
Als de situatie in een stroomgebied grensoverschrijdende effecten heeft op de zwemwaterkwaliteit, werken de bevoegde instanties naar behoren samen, onder meer door passende informatie-uitwisseling en gezamenlijk optreden om die effecten te beheersen. De Vlaamse Milieumaatschappij] neemt daartoe in voorkomend geval de nodige initiatieven in relatie tot de samenwerkingsorganen die werden belast met taken inzake het waterkwaliteitsbeheer van de internationale stroomgebieden ingevolge internationale verdragen waarbij het Vlaamse Gewest partij is.
```

### flemish-vlarem-ii-1995 p-09caff0e076eecc56ebe028c (cited by lk-09caff0e-076e-4cc5-aebe-028ca7c49b07)

```text
ART. 2.3.7.8.1. (vanaf 2008-05-15)
Met behoud van de toepassing van de procedure vermeld in artikel 2.3.7.2.2, richt de Vlaamse Milieumaatschappij een permanent meldpunt op. Via dat meldpunt kan het publiek met alle mogelijke communicatiemiddelen voorstellen, opmerkingen of klachten formuleren over de toestand van de zwemwaterkwaliteit.
```

### flemish-vlarem-ii-1995 p-789cb4cd0ac94ee33d23d38e (context by lk-09caff0e-076e-4cc5-aebe-028ca7c49b07)

```text
ART. 2.3.7.9.1. (vanaf 2008-05-15)
```

### flemish-vlarem-ii-1995 p-3213d60add37bf625fed6ff5 (context by lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b)

```text
6. Algemene informatie over de aard van de gevaren voor zware ongevallen, met inbegrip van de potentiële effecten daarvan op de omwonende bevolking en het omliggende milieu;
7. In zoverre beschikbaar, adequate informatie over de maatregelen die de betrokken bevolking moet nemen en over de manier waarop ze zich moeten gedragen in het geval van een zwaar ongeval;
8. Een bevestiging dat de exploitant, in samenwerking met de nooddiensten, verplicht is adequate regelingen te treffen op het terrein om zware ongevallen aan te pakken en de effecten ervan tot een minimum te beperken;
9. Gegevens van de plaats waar verdere relevante informatie kan worden verkregen, behoudens de geheimhoudingsverplichtingen die overeenkomstig de wettelijke openbaarheidregels kunnen ingeroepen worden.
BIJLAGE 5.2.4.1. (vanaf 2006-08-01)
Bijlage A
VEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN
1. VEILIGHEIDSFILOSOFIE VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
1.1. Het belang van de geologische barrière
Isolering van afvalstoffen van de biosfeer is het einddoel voor de definitieve verwijdering van afvalstoffen in ondergrondse opslagplaatsen. De afvalstoffen, de geologische barrière en de onderaardse ruimten, met inbegrip van aangelegde structuren, vormen een systeem dat samen met alle andere technische aspecten aan de desbetreffende eisen moet voldoen.
Aan de eisen van de waterkaderrichtlijn (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). Artikel 11, lid 3, onder j), van die richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen.
1.2. Risicobeoordeling voor elke specifieke opslagplaats
De risicobeoordeling vereist de vaststelling van :
- het gevaar (in dit geval de gestorte afvalstoffen),
- de receptoren (in dit geval de biosfeer en mogelijk het grondwater),
- de wegen waarlangs uit het afval afkomstige stoffen de biosfeer kunnen bereiken, en
- de beoordeling van het effect van stoffen die de biosfeer kunnen bereiken.
Aanvaardingscriteria voor ondergrondse opslagplaatsen dienen te worden afgeleid van onder meer een analyse van het opberggesteente, dus er dient te worden aangetoond dat geen van de in bijlage I van de richtlijn afvalstoffen genoemde voorwaarden (met uitzondering van de punten 2, 3, 4 en 5 van die bijlage I) van toepassing zijn.
De aanvaardingscriteria voor ondergrondse opslagplaatsen kunnen alleen met inachtneming van de plaatselijke omstandigheden worden bepaald. Daartoe is het nodig de geschiktheid van de lagen voor de aanleg van een opslagplaats aan te tonen, d.w.z. te beoordelen wat de risico's voor insluiting zijn,
```

### flemish-vlarem-ii-1995 p-0b8820aec7f0019b8e77124b (cited by lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b)

```text
rekening houdend met het totaalsysteem van de afvalstoffen, de aangelegde structuren en onderaardse ruimten en het opberggesteente.
Uitvoering van de risicobeoordeling van de installatie dient te geschieden voor zowel de operationele als de postoperationele fase. Op grond van deze beoordelingen is het mogelijk de vereiste beheersings- en veiligheidsmaatregelen vast te stellen en de aanvaardingscriteria te formuleren.
Er wordt een geïntegreerde prestatiebeoordelingsanalyse gemaakt, bestaande uit de volgende onderdelen :
1. geologische beoordeling,
2. geomechanische beoordeling,
3. hydrogeologische beoordeling,
4. geochemische beoordeling,
5. beoordeling van het effect op de biosfeer,
6. beoordeling van de operationele fase,
7. langetermijnbeoordeling,
8. beoordeling van het effect van alle oppervlaktevoorzieningen ter plaatse.
1.2.1. Geologische beoordeling
Een diepgaand onderzoek naar of grondige kennis van de geologische gesteldheid van een stortplaats is vereist. Dit houdt in onderzoek naar en analyse van de soorten gesteenten, de bodem en de topografie. De geologische beoordeling dient aan te tonen of de stortplaats geschikt is voor ondergrondse opslag. De beoordeling dient ook de locatie, frequentie en structuur van breuken of scheuren in omringende geologische lagen en het mogelijke effect van seismische activiteit op deze structuren te betreffen. Ook dient onderzoek te worden gedaan naar alternatieve locaties voor ondergrondse opslag.
1.2.2. Geomechanische beoordeling
De stabiliteit van de onderaardse ruimten moet worden aangetoond door middel van passende onderzoeken en prognoses. Het gestorte afval dient deel uit te maken van deze beoordeling. De processen dienen op systematische wijze te worden geanalyseerd en gedocumenteerd.
Aangetoond dient te worden :
1. dat tijdens en na de vorming van de onderaardse ruimten geen vervorming in de ruimte zelf of aan het aardoppervlak is te verwachten die afbreuk kan doen aan de exploitatie van de ondergrondse opslagplaats of een weg naar de biosfeer kan verschaffen;
2. dat het draagvermogen van de onderaardse ruimte voldoende is om instorting ervan tijdens de exploitatie te voorkomen;
3. dat het gestorte materiaal de noodzakelijke stabiliteit moet hebben die verenigbaar is met de geomechanische eigenschappen van het opberggesteente.
1.2.3. Hydrogeologische beoordeling
```

### flemish-vlarem-ii-1995 p-f690caeffafc9e38df7d4dfd (context by lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b)

```text
Er is een diepgaand onderzoek naar de hydraulische eigenschappen nodig om het stroompatroon van het grondwater in de omringende lagen te beoordelen op basis van informatie over de hydraulische geleidbaarheid van de gesteentemassa, scheuren en de hydraulische gradiënten.
1.2.4. Geochemische beoordeling
Er is diepgaand onderzoek naar de samenstelling van het gesteente en het grondwater nodig voor een beoordeling van de huidige samenstelling van het grondwater en de mogelijke ontwikkeling daarvan in de tijd, de aard en hoeveelheid van scheuren opvullende mineralen, alsmede een kwantitatieve
mineralogische beschrijving van het opberggesteente. Het effect van variabiliteit op het geochemische systeem dient te worden beoordeeld.
1.2.5. Beoordeling van het effect op de biosfeer
Er is onderzoek nodig naar de biosfeer waarop de ondergrondse opslagplaats effect zou kunnen hebben. Er zijn referentiestudies nodig om plaatselijke natuurlijke achtergrondniveaus van relevante stoffen te definiëren.
1.2.6. Beoordeling van de operationele fase
Voor de operationele fase dient de analyse het volgende aan te tonen :
1. de stabiliteit van de onderaardse ruimten overeenkomstig punt 1.2.2;
2. er is geen onaanvaardbaar risico dat er een route ontstaat van de afvalstoffen naar de biosfeer;
3. er zijn geen onaanvaardbare risico's die van invloed zijn op de exploitatie van de opslagplaats.
Tegelijk met het aantonen van de operationele veiligheid moet een systematische analyse van de exploitatie van de opslagplaats worden gemaakt op basis van specifieke gegevens over de afvalboekhouding, het beheer van de voorziening en het exploitatieplan. Aangetoond dient te worden
dat de afvalstoffen niet op een zodanige chemische of fysische wijze met het gesteente zullen reageren dat de sterkte en dichtheid van het gesteente kunnen worden aangetast en de opslagplaats zelf in gevaar kan worden gebracht. Om deze redenen mogen, naast de krachtens artikel 5, lid 3, van de richtlijn afvalstoffen uitgesloten afvalstoffen, afvalstoffen die onder de opslagomstandigheden(temperatuur, vochtigheid) spontaan kunnen ontbranden, gasvormige producten, vluchtige afvalstoffen en afvalstoffen die afkomstig zijn van inzameling in de vorm van ongeïdentificeerde mengsels niet worden aanvaard.
Nagegaan dient te worden welke specifieke incidenten in de operationele fase kunnen leiden tot het ontstaan van een route tussen de afvalstoffen en de biosfeer. De verschillende typen potentiële operationele risico's dienen in specifieke categorieën te worden ondergebracht. De mogelijke effecten ervan dienen te worden beoordeeld. Aangetoond dient te worden dat er geen onaanvaardbaar risico bestaat dat de opslagplaats zodanig deformeert dat er een verbinding met de biosfeer kan ontstaan.
Er dient te worden gezorgd voor maatregelen voor noodsituaties.
1.2.7. Langetermijnbeoordeling
Teneinde aan de doelstellingen van duurzaam storten te voldoen, moet de risicobeoordeling ook betrekking hebben op de lange termijn. Er dient met zekerheid te worden vastgesteld dat er na beëindiging van de actieve exploitatie van de ondergrondse opslagplaats ook op lange termijn geen routes naar de biosfeer ontstaan.
Ten aanzien van de barrières van de ondergrondse opslaglocatie (bijvoorbeeld de kwaliteit van de afvalstoffen, aangelegde structuren, aanaarding en afdichting van schachten en boorgaten), het gedrag van het opberggesteente, de omringende lagen en de deklaag is een kwantitatieve langetermijnbeoordeling nodig op basis van voor de opslagplaats specifieke gegevens of voldoende voorzichtige veronderstellingen. Daarbij dient rekening te worden gehouden met de geochemische en geohydrologische omstandigheden zoals de grondwaterstroom (zie de punten 1.2.3 en 1.2.4), de doeltreffendheid van de barrière, de natuurlijke binding aan de grond alsmede de uitloging van de gestorte afvalstoffen.
De veiligheid op lange termijn van een ondergrondse opslagplaats dient te worden aangetoond door middel van een veiligheidsbeoordeling. Deze dient een beschrijving te omvatten van de begintoestand op een nauwkeurig omschreven tijdstip (bijvoorbeeld het tijdstip van sluiting) gevolgd door een scenario van belangrijke veranderingen die in de loop van de geologische tijd zijn te verwachten. Ten slotte moeten de gevolgen van het vrijkomen van relevante stoffen uit de ondergrondse opslagplaats worden beoordeeld voor verschillende scenario's waarin rekening wordt gehouden met de mogelijke langetermijnontwikkeling van de biosfeer, de geosfeer en de ondergrondse opslagplaats.
Bij de beoordeling van de langetermijnrisico's van afvalstortplaatsen dient geen rekening te worden gehouden met stutten en de bekleding van de onderaardse ruimten vanwege de beperkte levensduur ervan.
```

### flemish-vlarem-ii-1995 p-4b96071522356b4d5a5d6789 (context by lk-0d6b83ab-9b16-4829-a339-d474c9e62d08)

```text
§ 4. De analyses in het kader van de controle- en toezichtsprocedures moeten worden uitgevoerd door een erkend laboratorium. Indien de exploitant de analyses voor het accepteren van de afvalstoffen in eigen beheer uitvoert, moet hiervoor een erkenning worden bekomen.
De procedures, methodes en apparatuur voor gas- percolaat- en grondwatermetingen dragen de goedkeuring van de toezichthoudende overheid. De praktische uitvoering van de monsterneming en metingen wordt vooraf goedgekeurd door een terzake erkend laboratorium tenzij de monsterneming en de metingen door een terzake erkend laboratorium zelf worden uitgevoerd. Hetzelfde geldt voor de plaats van monsterneming of het meetpunt. De gascontrole moet representatief zijn voor elk gedeelte van de stortplaats.
```

### flemish-vlarem-ii-1995 p-783ef937ceb5564dc2b2c54b (context by lk-0e6d832e-1b3f-49f7-adf3-c6c4c9e62d10)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```

### flemish-vlarem-ii-1995 p-0e6d832e1b3f19f7fdf3c6c4 (cited by lk-0e6d832e-1b3f-49f7-adf3-c6c4c9e62d10)

```text
ART. 5.2.2.3.1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen, vermeld in de subrubrieken 2.2.3, a), b) en c) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-82289a705bd600c29446d272 (context by lk-0e6d832e-1b3f-49f7-adf3-c6c4c9e62d10)

```text
ART. 5.2.2.3.2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-rainwater-decree-2023 p-1f66fb89900e310db76464ab (context by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e)

```text
Artikel 1. ( 02/10/2023 - ... )
Dit besluit wordt aangehaald als: de Hemelwaterverordening van 2023.
```

### flemish-rainwater-decree-2023 p-74c699d55b97d636f784c199 (cited by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e)

```text
Artikel 2. ( 02/10/2023 - ... )
In dit besluit wordt verstaan onder:
1° aftappunt: de plaats waar hemelwater uit de hemelwaterput wordt afgetapt voor gebruik;
2° afvalwater: het water dat overeenkomstig artikel 1.1.2. van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne als afvalwater wordt beschouwd;
3° buffervoorziening: een voorziening om hemelwater tijdelijk te bufferen, waarbij in de lediging wordt voorzien met een vertraagde lozing en indien relevant een noodoverlaat;
4° groendak: een dak waar het water wordt opgeslagen onder of in de afwerkingslaag en waarbij de afwerkingslaag uit een vegetatielaag bestaat;
5° hemelwater: de verzamelnaam voor regen, sneeuw, hagel, met inbegrip van dooiwater;
6° hemelwaterput: een constructie voor de opvang van hemelwater die geledigd wordt door het water te gebruiken;
7° horizontale dakoppervlakte: de oppervlakte van de verticale projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak zonder de gebruikelijke dakgoten;
8° infiltratie: het insijpelen van hemelwater in de bodem en de ondergrond;
9° infiltratievoorziening: een voorziening voor de opvang van hemelwater die geledigd wordt door de infiltratie van hemelwater;
10° lozing: de emissie naar afvoerkanalen die daarvoor bestemd zijn;
11° waterdoorlatende verharding: een verharding die is uitgevoerd met waterdoorlatende materialen, in voorkomend geval geplaatst op een waterdoorlatende funderingslaag en onderfunderingslaag;
12° werken aan de afwatering: werken aan een bestaand gebouw of bestaande overdekte constructie waarbij de afvoer van zowel afval- en hemelwater ingrijpend wordt aangepast.
```

### flemish-rainwater-decree-2023 p-85c7c8de13fcf7dbe9bfb1d7 (context by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e)

```text
Hoofdstuk 2. Toepassingsgebied (... - ...)
```

### flemish-rainwater-decree-2023 p-10df3a5c3d9334df2a754865 (context by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e)

```text
Artikel 2(Definities)
Voorliggende verordening voorziet volgende definities:
1° aftappunt
Deze definitie wordt overgenomen uit de huidige Hemelwaterverordening van 2013.
2° afvalwater
In de definitie van afvalwater wordt verwezen naar de definitie die opgenomen is in VLAREM. Deze luidt:
"- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen;"
Op deze manier kan er nooit een verschil zijn tussen afvalwater zoals beschouwd in VLAREM en voorliggende hemelwaterverordening.
3° buffervoorziening
De definitie van buffervoorziening wordt beperkt verfijnd in vergelijking met de hemelwaterverordening van 2013 om dit meer af te stemmen op de realiteit.
Tijdens het openbaar onderzoek werd de vraag gesteld wanneer een noodoverlaat niet relevant zou zijn. Een mogelijkheid tot overloop, in welke vorm ook, zou steeds aanwezig moeten zijn.
"Indien relevant" laat maatwerk toe. Een noodoverlaat is een fysische constructie zoals een buis. Maar een andere aanleg kan er ook uit bestaan dat de constructie bovengronds overloopt zonder dat er schade te verwachten is, waarbij er dus geen specifieke aanleg van een noodoverlaat nodig is.
4° groendak
Een groendak wordt gedefinieerd als een dak waar het water opgeslagen wordt onder of in de afwerkingslaag en waarbij de afwerkingslaag uit een vegetatielaag bestaat.
Niet eender welk groendak bevat voldoende hemelwaterbuffercapaciteit om als waterberging te fungeren. In praktijk wordt een `groendak' soms gebruikt om aan de hemelwaterbuffering en hergebruik onderuit te komen blijkt - eerder vanuit het economisch dan van het ecologisch of waterbergend principe. Echter, ook daken met een lage buffercapaciteit zijn te beschouwen als groendaken.
In de definitie wordt dan ook geen minimale opvangcapaciteit voorzien, wel in de inhoudelijke bepaling waar de de in rekening te brengen afwaterende oppervlakte berekend wordt. Regelgevende elementen, zoals de opvangcapaciteit van een groendak, dienen niet opgenomen te worden in de definities.
5° hemelwater
Deze definitie stemt overeen met de definitie, gehanteerd in de Hemelwaterverordening van 2013.
6° hemelwaterput
Aan de definities is een definitie van een hemelwaterput toegevoegd aangezien deze ontbrak bij de definities van de hemelwaterverordening van 2013.
```

### flemish-rainwater-decree-2023 p-56e2e3be5445b3e86ee7e848 (cited by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e)

```text
De definitie verplicht niet dat de put een ondergrondse constructie moet zijn. Een bovengronds reservoir is eveneens mogelijk. Zo kan een echt retentiedak zonder vegetatielaag beschouwd worden als een hemelwaterput die zich op het dak bevindt, als hij voldoet aan de vereisten van de verordening, zoals het uitgerust zijn met een pompinstallatie die onder andere de WC's bedient.
7° horizontale dakoppervlakte
De definitie van de hemelwaterverordening van 2013 wordt verduidelijkt in die zin dat het gaat over de verticale projectie, zonder de gebruikelijke dakgoten. Het is deze maatvoering die wordt vermeld op architectuurplannen, en die daardoor controleerbaar is voor een adviesverlener. (VVP overlegvergadering & bemerking tijdens openbaar onderzoek)
Als een hellend dak uitgeeft op een plat dakje, dan kan dit plat dakje niet beschouwd worden als een gebruikelijke dakgoot en moet zijn oppervlakte wel in rekening worden gebracht.
8° Infiltratie
Deze definitie is nagenoeg identiek overgenomen uit de hemelwaterverordening van 2013. Er is enkel aan toegevoegd dat infiltratie gaat over het indringen in de ondergrond.
9° infiltratievoorziening
De definitie van infiltratievoorziening werd verduidelijkt in vergelijking met de hemelwaterverordening van 2013. Daarnaast is toegevoegd dat het hier gaat over infiltratievoorzieningen voor hemelwater.
10° lozing
Deze definitie stemt overeen met de definitie, opgenomen in de Hemelwaterverordening van 2013.
11° waterdoorlatende verharding
Waterdoorlatende verhardingen worden gedefinieerd, aangezien de delen die uitgevoerd zijn als waterdoorlatende verharding niet mee worden opgenomen. (zie art. 8, § 2)
Dit zijn verhardingen die zijn uitgevoerd met waterdoorlatende materialen, zoals waterpasserende stenen, waterdoorlatend beton, ... in voorkomend geval geplaatst op een waterdoorlatende funderingslaag en een waterdoorlatende onderfunderingslaag waar het water gebufferd wordt.
Zo kan steenslagverharding vallen onder verharding die met waterdoorlatende materialen is uitgevoerd. De aanwezigheid van een funderingslaag en onderfunderingslaag (die eveneens waterdoorlatend dient te zijn) is niet verplicht. Het feit dat de steentjes zelf (vanzelfsprekend) niet waterdoorlatend zijn, is irrelevant. Het water infiltreert tussen de steentjes.
Het begrip `onderfunderingslaag' krijgt geen nadere invulling. De opbouw van waterdoorlatende wegenis inclusief de term onderfundering is o.a. duidelijk opgenomen en verduidelijkt in de technische richtlijnen van het onderzoekscentrum voor de wegenbouw: https://brrc.be/sites/default/files/2019-10/dossier05_nl.pdf
Op basis van de besprekingen binnen het CIW lijkt het aangewezen om te streven naar een minimaal nuttig bergingsvolume van 330 m3/ha waarbij de volledige opbouw een minimale doorlatendheid moet hebben van 5,4 x 10 -5 m/s in combinatie met maatregelen om te vermijden dat water bovengronds afstroomt naar derden indien het hellingspercentage hoger is dan 0,5%. Bij grotere hellingspercentages moeten er sowieso in de onderfundering extra maatregelen worden genomen, waardoor dit enkel via bijkomende motivatie kan aangevraagd worden zodat de vergunningverlener de garantie heeft dat er ook effectief een goede en werkbare uitvoering op terrein wordt voorzien.
Het hellingspercentage wordt voor de duidelijkheid in de verordening zelf opgenomen. Wel brengen we dit van 0.5% (wat volgens meerdere inspraakreacties vrij onrealistisch is aangezien elke oprit of verharding wel een bepaalde hellingsgraad heeft) naar 2%.
Hellingspercentages die hoger zijn dan 2% hebben tot gevolg dat er zonder extra maatregelen water op het lager gelegen stuk zal uittreden als de verharding volledig waterverzadigd is. Bij hogere hellingen zullen zoals gesteld maatregelen moeten genomen worden om dit te vermijden. Als dat niet haalbaar is, zullen andere uitvoeringsmethodes voorzien moeten worden waarbij bv. een rooster tot de mogelijkheden behoort. Dit is detailontwerp en kan echter niet opgenomen worden in een uitvoeringsbesluit, zonder elke ontwerpvrijheid en innovatie te beknotten.
Deze randvoorwaarden zijn niet zijn opgenomen in voorliggende vordering.
Er wordt immers voor geopteerd om in het besluit geen eisen te stellen aan waterdoorlatende materialen. Het technisch achtergronddocument zal dit verder uitwerken en verduidelijken welke types materialen en funderingsmaterialen al dan niet waterdoorlatend zijn. Hier kan eventueel nagegaan worden of een globale technische norm voor waterdoorlaatbaarheid mogelijk is (SERV-Minaraad p. 13).
```

### flemish-rainwater-decree-2023 p-c4c217994722083135499f52 (cited by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e)

```text
In tegenstelling tot Waterwegwijzer of andere publicaties die bedoeld zijn om tips te geven, is het niet aangewezen in een reglementair besluit voorbeelden of een limitatieve lijst op te nemen. Niet alleen zou dit zeer complex worden, het gevaar bestaat dat hierdoor mogelijk bestaande of nieuwe types verhardingen worden uitgesloten die wel voldoen.
Tijdens het openbaar onderzoek werd gevraagd om de eisen omtrent waterdoorlatende verhardingen in overeenstemming te brengen met hetgeen beschreven in het Standaardbestek 250. Dit standaardbestek is zeer technisch en gericht op het aanbesteden van projecten en omvat daarnaast verschillende soorten waterdoorlatende verhardingen, onderfunderingslagen e.d. Een eenduidige definitie van een waterdoorlatende verharding is hierin niet opgenomen. Zoals gesteld wordt het hellingspercentage op een meer realistische 2% gebracht en opgenomen in het besluit zelf. Boven dit percentage zullen extra maatregelen nodig zijn om te voorkomen dat water te snel afwatert naar lager gelegen delen van de verharding. Er kan dus perfect gewerkt worden met waterdoorlatende verhardingen met hogere hellingspercentages, mits het respecteren van een correcte uitvoeringswijze. Dit dient echter in een technisch achtergronddocument uitgewerkt te worden en vormt geen onderdeel van het besluit.
Dit technisch achtergronddocument kan ook nader ingaan op de waterdoorlatendheid van niet-uniforme oppervlakten, vereiste waterdoorlatendheid van de voegen, ... Dit document zal ook de nodige concrete voorbeelden bevatten, zodat de beoordeling door de gemeente mogelijk wordt en de burger kan inschatten wat dit betekent. (zie SARO randnr.11)
Bij het verlenen van een vergunning kan rekening gehouden worden met het feit dat waterdoorlatende verhardingen op termijn hun werking kunnen verliezen. Hoe hiermee kan worden omgegaan, zal in het technisch achtergronddocument uitgewerkt worden.
Bovendien kan de vergunningverlenende overheid in concrete gevallen alsnog beslissen geen steenslag toe te staan op locaties met zeer zware belastingen (zoals frequent vrachtwagenverkeer).
Daar waar de op 15 juli 2022 principieel goedgekeurde tekst nog sprak over "bufferen", werd terecht opgemerkt dat deze term verwijst naar een vorm van vertraagde afvoer, wat niet noodzakelijk is bij een waterdoorlatende verharding (bv. als deze wordt geplaatst op een voldoende drainerende ondergrond). Deze term wordt dan ook niet langer gehanteerd.
De richtlijnen van het WTCB voor waterdoorlatende verhardingen koppelen het al dan niet voorzien van een afvoer aan de doorlatendheid van de onderliggende grond. De definitie verplicht aldus geen (vertraagde) afvoer noch verbiedt deze, dit kan dus perfect afgestemd worden op lokale terrein-condities.
12° Werken aan de afwatering
Werken aan de afwatering worden gedefinieerd als werken aan een bestaande overdekte constructie of gebouw waarbij de afvoer van zowel afval- en hemelwater ingrijpend wordt aangepast.
Enkele voorbeelden:
- wordt in de straat een gescheiden stelsel aangelegd, dan zal in de naastliggende woningen enkel de afvoer van hemelwater ingrijpend worden aangepast. De afvoer van afvalwater blijft meestal zo goed als ongewijzigd. Er is in zo'n geval dan ook geen enkele verplichting om een hemelwaterput of infiltratievoorziening te plaatsen.
- Verandert een burger enkel de interne afvoeren van badkamer en keuken, dan blijft de afvoer van hemelwater ongewijzigd. Dit zijn dan ook geen "werken aan de afwatering". Een dergelijke verbouwing valt niet onder het toepassingsgebied van de verordening.
Is ook geen ingrijpende werken aan de afwatering, maar een punctuele ingreep:
- Het afbuigen van de regenpijpen naar het gazon met de plaatsing van een bijkomende douche op zolder
Zowel het hemelwaterafvoersysteem als het afvoersysteem van afvalwater moeten beide ingrijpend worden gewijzigd, wil een verbouwing onder het toepassingsgebied van de verordening vallen.
De SARO vraagt te verduidelijken waarom een aanpassing van zowel het afval- als het hemelwatertracé als voorwaarde wordt gehanteerd. Dit impliceert immers dat voorliggend besluit niet van toepassing zou zijn in het geval van horizontale dak-uitbreidingen of van verbouwingen waarbij de volledige dakconstructie wordt vernieuwd, zonder aanleg van een afvoerpunt van het afvalwatertracé. De raad meent dat met deze voorwaarde een aantal evidente opportuniteiten onbenut blijven. (SARO randnr.8)
Het lijkt ons toch verregaand om bij verbouwingen waarbij ofwel enkel het afvalwatersysteem gewijzigd wordt ofwel enkel het hemelwatersysteem gewijzigd wordt, de verordening toe te passen. Dit neemt niet weg dat ook in die situaties de burgers er voor kunnen kiezen om alvast voorzieningen te plaatsen, ook al is dat niet verplicht.
Een aantal bezwaarindieners vroeger om concrete criteria vast te leggen voor aanpassingen die als `ingrijpend' beschouwd worden.
Het is quasi onmogelijk om eenvoudige criteria in een regelgevende tekst vast te leggen die moeten bepalen of een werk een ingrijpende wijziging is of niet gelet op de veelheid van situaties die zich kan voordoen. Dit kan enkel via voorbeelden in het technisch achtergronddocument gebeuren.
Het gaat immers niet enkel over het aantal lopende meter afvoer die wordt aangepakt, en de verhouding ervan tot de rest van de afvoerinstallatie, maar ook om vragen als:
```

### flemish-rainwater-decree-2023 p-0e2b826da31c506156d875fb (context by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e)

```text
- Is het bovengronds of ook ondergronds?
- Is het een loutere vervanging op dezelfde plek, of is het een wijziging van locatie?
Een combinatie van antwoorden op dergelijke vragen kan aangeven of iets ingrijpend is of niet.
Ten opzichte van de huidige hemelwaterverordening zijn een aantal definities verwijderd zoals het volume van de infiltratievoorziening en buffervoorziening, aangezien deze in meer detail aan bod komen in de relevante artikels.
Daarnaast bevatte de op 15 juli 2022 principieel goedgekeurde tekst een definitie voor het begrip "retentiedak". Retentiedaken bergen een bepaald volume water en houden dit vast, terwijl het via gebruik, een vertraagde afvoer, een slimme sturing, e.d. kan geledigd worden.
Gelet op de verschillende bezwaren die wijzen op verschillende knelpunten met retentiedaken (verschillende definities, concrete toepassing, verschil in het in mindering brengen,...) wordt de definitie van retentiedak geschrapt.
Ook voor de VVP was niet geheel duidelijk hoe moest worden omgegaan met retentiedaken. (VVP overlegvergadering)
Een echt retentiedak zonder vegetatielaag kan beschouwd worden als een hemelwaterput die zich op het dak bevindt, als hij voldoet aan de vereisten van de verordening, zoals als hij is uitgerust met een pompinstallatie die onder andere de WC's bedient. (=bovengrondse hemelwaterput)
Het gebruik van andere retentiedaken die niet volledig aan de eisen van de hemelwaterput voldoen, om de afwaterende oppervlakte in mindering te brengen (dimensionering van de infiltratie-of buffervoorziening) zal voortaan geregeld worden via de uitzonderingsmogelijkheid. Op die manier kan rekening gehouden worden met nieuwe, innovatieve oplossingen.
Het technisch achtergronddocument zal hier verder op ingaan.
Op de vraag om een definitie voor een kunstmatige afvoerweg voor hemelwater toe te voegen, wordt niet ingegaan. Dit begrip wordt immers nergens in de verordening zelf gehanteerd. Dit geldt eveneens voor begrippen zoals duurzaamheid, ontharding of verdroging.
Op de vraag van de SARO om een definitie te voorzien voor `uitbreiden' wordt niet ingegaan. Als dit begrip al gedefinieerd zou moeten worden, is voorliggende verordening niet de juiste plaats. (SARO randnr. 10). Dit geldt eveneens voor het voorzien van een definitie voor het begrip "verharding". (SERV-Minaraad p. 13)
Het moge wel duidelijk zijn dat met uitbreiden hier horizontale uitbreidingen worden beoogd. Een hellend dak plaatsen op een gebouw dat momenteel een plat dak heeft, willen we niet vatten met de verordening.
Hoofstuk 2. Toepassingsgebied
```

### flemish-rainwater-decree-2023 p-4d314f3b8558fb42708b064a (context by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e)

```text
Artikel 21. ( 02/10/2023 - ... )
Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.
Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat.
```

### flemish-rainwater-decree-2023 p-79831a29e6baba146fb84b03 (cited by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e)

```text
Artikel 22. ( 02/10/2023 - ... )
Dit besluit treedt in werking op 2 oktober 2023.
De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden.
```

### flemish-rainwater-decree-2023 p-d136b0b9ac76a72317a40337 (context by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e)

```text
Artikel 23. ( 02/10/2023 - ... )
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 07/12/2026
```

### flemish-rainwater-decree-2023 p-641c0b256ecdd9d03acdab91 (cited by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 7. ( 02/10/2023 - ... )
```

### flemish-rainwater-decree-2023 p-984a8ea5d8c4c9b46133884a (cited by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
§1. Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, dat een woongelegenheid bevat, is de plaatsing van een of meer hemelwaterputten verplicht.
Het minimale volume van de hemelwaterput of hemelwaterputten bedraagt:
1° bij een horizontale dakoppervlakte kleiner dan 80 vierkante meter: 5000 liter;
2° bij een horizontale dakoppervlakte vanaf 80 vierkante meter, maar kleiner dan 120 vierkante meter: 7500 liter;
3° bij een horizontale dakoppervlakte vanaf 120 vierkante meter, maar kleiner dan 200 vierkante meter: 10.000 liter;
4° bij een horizontale dakoppervlakte vanaf 200 vierkante meter: minimaal 100 liter per vierkante meter horizontale dakoppervlakte tenzij uit de aanvraag blijkt dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume.
Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-b09ec17a05dacada80469ba9 (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
§2. Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, met meerdere woongelegenheden is de plaatsing van een of meer hemelwaterputten verplicht.
Het volume van de hemelwaterput of hemelwaterputten bedraagt minimaal 100 liter per vierkante meter horizontale dakoppervlakte. Per overschreden schijf putvolume van 5000 liter wordt minimaal een woongelegenheid op de hemelwaterput aangesloten, met een minimum van één, voor zover er voldoende woongelegenheden aanwezig zijn.
Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-91c8bfc5127ad0734c6b1e24 (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Hoofdstuk 4. Normen voor de verplichte plaatsing van een hemelwaterput, infiltratievoorziening of buffervoorziening met vertraagde afvoer (... - ...)
```

### flemish-rainwater-decree-2023 p-c80f7293c32cac4ca86e5134 (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 6(Verhouding met afvalwater)
Dit artikel bevat de verplichting van gescheiden afvoer van hemelwater en afvalwater.
Voor wat verstaan moet worden onder afvalwater wordt aangesloten bij de definitie van VLAREM.
Pro memorie:
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen;
Dit artikel omvat geen belangrijke wijzigingen. Er wordt enkel wel verduidelijkt wat er in dit artikel (en enkel in dit artikel) met bestaande gebouwen wordt bedoeld, namelijk deze bebouwing die reeds aanwezig was voor de vorige verordening uit 2004 in voege was getreden.
Aldus is deze bepaling afgestemd met VLAREM en worden twee verschillende bepalingen voor dezelfde ingreep vermeden.
Dit artikel is toegevoegd om te vermijden dat voor gebouwen die reeds onderworpen waren aan de hemelwaterverordening bijkomende maatregelen genomen moeten worden. In dat opzicht kan deze bepaling niet geschrapt worden.
Systemen inzake grijs- of zwartwaterrecuperatie zijn niet gevat door de verordening. Dit zit grotendeels nog in de proefprojectfase en kan via een uitzondering opgevangen worden. Het is aangewezen om dergelijke zaken in het technisch achtergronddocument al kort aan te halen.
Dit artikel moet gelezen worden samen met het toepassingsgebied van de verordening.
Hoofstuk 4. Normen inzake de verplichte plaatsing van een hemelwaterput, infiltratievoorziening of buffervoorziening met vertraagde afvoer
```

### flemish-rainwater-decree-2023 p-b966857a560e7c6807187f90 (cited by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
Artikel 7(Hemelwaterput)
Het artikel 7 van de Hemelwaterverordening van 2013 wordt sterk uitgebreid om enerzijds het opvangvolume van regenwaterputten te vergroten om droogteperiodes te kunnen overbruggen en anderzijds om maximaal gebruik van regenwater op te leggen. In de huidige situatie volstaat één aftappunt, bijvoorbeeld een buitenkraantje, waardoor de functie van hemelwaterputten in het integrale waterbeheer uiterst beperkt is.
•Verplichting bij welbepaalde handelingen
De plaatsing van een of meer hemelwaterputten is verplicht bij:
- nieuwbouw of herbouw van een overdekte constructie
- verbouwing van een bestaande overdekte constructie, met werken aan de afwatering
In de realiteit blijkt bij renovatie het gebruik van regenwater voor sanitair e.d. vandaag de dag niet systematisch ingebouwd te worden. Het is echter van belang om van deze gelegenheid gebruik te maken om dit gebruik mee te voorzien. Indien gebruik niet mogelijk blijkt omwille van technische redenen, kan dit natuurlijk steeds via een uitzonderingsaanvraag gemotiveerd worden.
- uitbreiding van een bestaande overdekte constructie.
Hierbij wordt een onderscheid gemaakt tussen
- alle gebouwen, zodra ze juist 1 woongelegenheid bevatten. Dus ook op een groot gebouw met een inpandige conciërgewoning. ( § 1)
- alle gebouwen die meerdere woongelegenheden bevatten, ook als ze andere functies omvatten. ( § 2)
- alle overdekte constructies die geen enkele woongelegenheid bevatten. ( § 3)
Bij kleine constructies zoals tuinhuizen en carports wordt uiteraard de voorkeur gegeven aan infiltratie ter plekke.
De hemelwaterverordening 2013 verplichtte een hemelwaterput bij nieuwbouw of herbouw. Hierbij werd geen uitzondering gemaakt voor bestaande, onvergunde gebouwen. Met andere woorden, de verordening 2013 was ook van toepassing bij regularisatie-aanvragen.
Het is niet de bedoeling om bestaande, onvergunde overdekte constructies of gebouwen buiten het toepassingsgebied van de Hemelwaterverordening 2023 te laten vallen.
Vandaar dat verduidelijkt wordt wat onder bestaande gebouwen of bestaande overdekte constructies moet worden begrepen, nl. de hoofdzakelijk vergunde of vergund geachte gebouwen of hoofdzakelijk vergunde of vergund geachte overdekte constructies die gebouwd zijn op het ogenblik van de vergunningsaanvraag of, als het over van vergunning vrijstelde handelingen betreft, op het ogenblik van de start van deze vrijgestelde handelingen. ( § 6)
Deze definitie is bewust verschillend van de definitie in artikel 6, waar het gaat over de verplichting van gescheiden afvoer van hemelwater en afvalwater.
De SARO vindt het positief dat de plaatsing van een hemelwaterput ook in het geval van uitbreidingen en verbouwingen met werken aan de afwatering wordt verplicht. De raad merkt op dat de plaatsing van een hemelwaterput bij een bestaande constructie technisch niet altijd evident is, en vindt het positief dat voorliggend besluit hiertoe afwijkingsmogelijkheden voorziet.
Wat betreft de vraag tot verdere verduidelijking van de begrippen `verbouwen' en `uitbreiden', wordt verwezen naar de bespreking van artikel 4. (SARO randnr. 12)
•Minimaal volume van de hemelwaterput
```

### flemish-rainwater-decree-2023 p-5a6d41f43628ca1f7ebce54c (context by lk-ed07ae54-5fec-46f3-bb9c-8987a4f68d5d)

```text
De minimale volumes van hemelwaterputten worden gekoppeld aan de horizontale dakoppervlaktes bij nieuwbouw of herbouw.
Er wordt een minimaal volume vastgelegd voor ééngezinswoningen ( § 1) dat afgestemd is op de beschikbare klimaatscenario's en een standaard verbruik. Hierbij is een getrapt systeem ingeschreven waarbij bij grotere dakoppervlaktes ook grotere hemelwaterputten worden opgelegd.
Het is steeds toegestaan om grotere putten te installeren, maar op basis van modelleringen blijkt dat dit niet steeds nuttig is. In bepaalde situaties is de grootte van de dakoppervlakte limiterend voor de waterbeschikbaarheid en niet het volume van de hemelwaterput.
De regelgeving voorziet dus niet dat een grotere opvang verplicht is als uit de aanvraag blijkt dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume.
Dit biedt een voldoende garantie dat er geen nodeloze investeringen gebeuren en in specifieke situaties kan altijd steeds via een uitzondering gemotiveerd worden waarom voor een bepaalde oplossing gekozen is.
Hoewel de berekening van de inhoud volgens sommigen zorgt voor onlogische situaties, is dit het gevolg van het werken met sprongen. Een regeling met bv. een minimaal bijkomend volume per vierkante meter horizontale dakoppervlakte maakt de berekening alleen maar complex. Op basis van het huidige voorstel is het heel duidelijk hoeveel volume hemelwaterput er bij een bepaalde woning moet voorzien worden.
Hoewel een hemelwaterput van 5 000 liter bij een woning tot 80 m2 klein lijkt, en niet aangepast aan de klimaatverandering, wordt niet verplicht om een grotere put te plaatsen bij een gebouw kleiner dan 80 m2 omdat de toevoerende dakoppervlakte anders te beperkt is om de put te vullen.
Er wordt bij de berekening geen variatie in gezinsgrootte in rekening gebracht. Hoewel bij grotere gezinnen meer gebruik mogelijk zal zijn dan bij kleinere gezinnen, is er geen relatie te leggen tussen gezinsgrootte en dakoppervlakte. Het is echter steeds toegelaten om grotere regenwaterputten te steken als men verwacht dat er veel meer hergebruik is. Hierbij moet er rekening mee gehouden worden dat de toevoerende dakoppervlakte eveneens maatgevend is om een vulling van de regenwaterputten te krijgen.
Daarnaast wordt aangegeven dat bij verbouwingen met werken aan de afwatering of uitbreidingen een bijkomende hemelwaterput niet verplicht is als er al een hemelwaterput voor het bestaande gebouw aanwezig is.
Er is voor gebouwen met meerdere woongelegenheden ( § 2) eveneens een aparte passage opgenomen. De gebruiksmogelijkheden bij nieuwbouw of herbouw zijn hier zeer groot, maar vaak worden deze sterk onderbenut. Gezien de ligging in vaak meer verstedelijkt gebied met soms weinig andere mogelijkheden voor opvang van hemelwater, is een maximale inzet op gebruik van hemelwater aan de orde.
Er wordt een minimaal volume voorzien per vierkante meter horizontale dakoppervlakte.
Per begonnen putvolume van 5000 liter wordt minimaal een wooneenheid op de hemelwaterput aangesloten, voor zover er voldoende wooneenheden aanwezig zijn. Zo zal een tweegezinswoning met een dak van 110 m2 een put moeten voorzien van 11.000 liter, maar zullen er slechts 2 woongelegenheden op aangesloten worden. Bij een appartementsgebouw met 7 woongelegenheden en een dak van 110 m2 moet ook een put voorzien worden van 11.000 liter, maar moeten minstens 3 woongelegenheden worden aangesloten.
Het spreekt voor zich dat de verplichting tot maximaal hergebruik ( § 5) van toepassing is op elke aangesloten wooneenheid, en niet op de niet-aangesloten wooneenheden.
Bij verbouwingen met werken aan de afwatering of uitbreidingen waar er al een hemelwaterput voor het bestaande gebouw aanwezig is, is een bijkomende hemelwaterput niet verplicht.
Ook voor andere overdekte constructies die geen enkele woongelegenheid bevatten ( § 3), is de plaatsing van een of meer hemelwaterputten verplicht. Van het verplichte minimale volume kan worden afgeweken als uit de aanvraag blijkt dat de hergebruiksmogelijkheden niet in verhouding zijn tot het voorziene volume.
Als er geen gebruiksmogelijkheden zijn en ook in de toekomst redelijkerwijze niet beschikbaar zullen zijn, moet het water geïnfiltreerd of gebufferd worden.
Hier geldt dat bij een verbouwing met werken aan de afwatering of uitbreiding waar er al een hemelwaterput voor het bestaande gebouw aanwezig is, een bijkomende hemelwaterput pas verplicht is als hij minimaal 10.000 liter groot zou moeten zijn. Deze bijkomende hemelwaterput dient het bijkomend volume te bevatten.
•Gebruik van het opgevangen hemelwater ( § 4)
Zoals aangegeven is hemelwater een belangrijke bron van water die het gebruik van andere hoogwaardige waterbronnen kan beperken. Vandaar dat maximaal moet worden ingezet op het gebruik van hemelwater, waar dit omwille van kwaliteitsredenen mogelijk is.
Om dit mogelijk te maken wordt voorzien dat elke hemelwaterput moet worden uitgerust met een operationele pompinstallatie en een of meer aftappunten die het gebruik van het opgevangen hemelwater mogelijk maken, tenzij de aftappunten gravitair gevoed kunnen worden.
```


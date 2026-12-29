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
  "seconds": 15.1,
  "detail": "run by the remote factory executor at 0066a5be381d7fef4f75098a0729de0bf8f3dd0b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.9,
  "detail": "run by the remote factory executor at 0066a5be381d7fef4f75098a0729de0bf8f3dd0b"
 }
]
```

## lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d

- inputSha256: `c868a6974ed3bc9f808491122681e0d663347e297a73f85fc73f8f26547222b1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b196ea6621681caaf187ca23 (context), flemish-vlarem-ii-1995/p-370c3425fda3b2439ee83657 (cited), flemish-vlarem-ii-1995/p-c3de5d26e0f3ee3198002b78 (context), flemish-vlarem-ii-1995/p-f7e135b5e4943923446384af (context), flemish-vlarem-ii-1995/p-e7999b777417aa49f2cd29ca (cited), flemish-vlarem-ii-1995/p-c0f382fe074ab1453d8aeb7f (context), flemish-vlarem-ii-1995/p-a1197ef25655f8e47f7c9317 (context), flemish-vlarem-ii-1995/p-be1234e9a5ebb748a76f1e2c (cited), flemish-vlarem-ii-1995/p-46c429cb0dc53b5e68d82258 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d","kind":"obligation","title":"VLAREM II arts. 5.2.2.1.0, 5.2.2.1.3 § 3 and 5.2.2.1.4 § 2: at a recycling park (rubric 2.2.1.b), collected asbestos-cement waste and other waste with bonded asbestos is stored separately from the other construction and demolition waste, may undergo no operation other than sorting, and every necessary measure is taken to prevent the spread of fibres; a mini recycling park may not collect asbestos-containing material","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-370c3425fda3b2439ee83657","versionStart":"2019-10-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in rubriek 2.2.1.b) van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e7999b777417aa49f2cd29ca","versionStart":"2019-10-01","quote":"§ 3. Het ingezamelde asbestcementafval of ander asbesthoudend afval waarin asbest in gebonden vorm aanwezig is, moet gescheiden van de rest van het bouw- en sloopafval worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be1234e9a5ebb748a76f1e2c","versionStart":"2019-10-01","quote":"§2. Inzameling van asbesthoudend materiaal is niet toegestaan op het minirecyclagepark."}],"actor":{"text":"Operator of a recycling park classified under rubric 2.2.1.b) (subsection 5.2.2.1).","evidenceIds":["e1"]},"action":{"text":"Store collected bonded-asbestos waste apart from other construction and demolition waste, perform no operation on it other than sorting, and prevent fibre release.","evidenceIds":["e2"]},"conditions":[{"text":"The waste is asbestos-cement waste or other waste in which asbestos is present in bonded form.","evidenceIds":["e2"]}],"exceptions":[{"text":"A mini recycling park may not collect asbestos-containing material at all.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","These rules bind the recycling-park operator, not the person delivering waste; municipal acceptance rules (quantities, packaging, who may deliver) are set elsewhere and were not read.","Waste with non-bonded (friable) asbestos is not addressed by these passages.","Research proposition rejected by Fable, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-b196ea6621681caaf187ca23 (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§ 9. De afwatering van de omliggende percelen mag niet worden gehinderd.
```

### flemish-vlarem-ii-1995 p-370c3425fda3b2439ee83657 (cited by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
ART 5.2.2.1.0. (vanaf 2019-10-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in rubriek 2.2.1.b) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c3de5d26e0f3ee3198002b78 (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
ART. 5.2.2.1.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-f7e135b5e4943923446384af (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§ 2. De containers voor afgewerkte motorolie, die tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit een maximum inhoudsvermogen van 2 x 1.000 liter mogen hebben, worden geplaatst in een vloeistofdichte en oliebestendige inkuiping met een inhoud die tenminste gelijk is aan de inhoud van de daarin opgestelde oliecontainers.
```

### flemish-vlarem-ii-1995 p-e7999b777417aa49f2cd29ca (cited by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§ 3. Het ingezamelde asbestcementafval of ander asbesthoudend afval waarin asbest in gebonden vorm aanwezig is, moet gescheiden van de rest van het bouw- en sloopafval worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

### flemish-vlarem-ii-1995 p-c0f382fe074ab1453d8aeb7f (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§ 4. De ingezamelde elektrische en elektronische toestellen worden op een milieuverantwoorde wijze opgeslagen. Koel- en vriestoestellen worden droog en zodanig geplaatst dat het koelcircuit niet kan beschadigd worden. Beeldschermen worden in intacte toestand opgeslagen.
```

### flemish-vlarem-ii-1995 p-a1197ef25655f8e47f7c9317 (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§1. In de vergunningsaanvraag voor een minirecyclagepark moet aangetoond worden door de benutte oppervlakte of het type containers en de frequentie van lediging dat het park zich richt op kleine hoeveelheden in functie van de actieradius.
```

### flemish-vlarem-ii-1995 p-be1234e9a5ebb748a76f1e2c (cited by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§2. Inzameling van asbesthoudend materiaal is niet toegestaan op het minirecyclagepark.
```

### flemish-vlarem-ii-1995 p-46c429cb0dc53b5e68d82258 (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§3. In afwijking van de algemene bepalingen voor inrichtingen voor de verwerking van afvalstoffen zijn voor minirecyclageparken de volgende bepalingen niet van toepassing:
1° Artikel 5.2.1.2, § 5, vierde lid, inzake de controle van de aangevoerde afvalstoffen;
2° Artikel 5.2.1.5, § 2, inzake de toegankelijkheid en verkeersveiligheid van de inrichting;
3° Artikel 5.2.1.5, § 3, inzake de aanleg van parkeerruimte;
4° Artikel 5.2.1.5, § 5, inzake het groenscherm. Er wordt wel maximaal gestreefd naar de afscherming van het minirecyclagepark.
```


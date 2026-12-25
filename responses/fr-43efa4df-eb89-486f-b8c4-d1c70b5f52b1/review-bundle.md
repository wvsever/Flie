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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 131ffdb53278ba59de55f15bb8f5f4cad3c00ea3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.0,
  "detail": "run by the remote factory executor at 131ffdb53278ba59de55f15bb8f5f4cad3c00ea3"
 }
]
```

## lk-82289a70-5bd6-40c2-a446-d272a7c49b16

- inputSha256: `ec8eebf0164c4c7c0eca3dfe9e55750ebc4fd09ea3a9580cef8838a8e497112a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0e6d832e1b3f19f7fdf3c6c4 (cited), flemish-vlarem-ii-1995/p-82289a705bd600c29446d272 (cited), flemish-vlarem-ii-1995/p-77429acdab900d1a1e5f00cd (context), flemish-vlarem-ii-1995/p-783ef937ceb5564dc2b2c54b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82289a70-5bd6-40c2-a446-d272a7c49b16","kind":"exception","title":"Class 3 composting facility equipment and register exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-82289a705bd600c29446d272","versionStart":"2009-03-01","quote":"In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-82289a705bd600c29446d272","versionStart":"2009-03-01","quote":"ART. 5.2.2.3.2. (vanaf 2009-03-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e6d832e1b3f19f7fdf3c6c4","versionStart":"2009-03-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen, vermeld in de subrubrieken 2.2.3, a), b) en c) van de indelingslijst."}],"actor":{"text":"Class 3 facility in the scope of subdepartment 5.2.2.3","evidenceIds":["e1"]},"action":{"text":"The archived provision exempts the facility from a weighbridge, green screen and waste register.","evidenceIds":["e1"]},"conditions":[{"text":"Class 3; verify facility classification and other record duties.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e2","e3","e1"],"note":"Start of the archived version of VLAREM II art. 5.2.2.3.2. Its scope article, 5.2.2.3.1 (subrubrics 2.2.3, a), b) and c): composting), starts on the same day. An earlier version may have applied before this date. The article sets aside only the general VLAREM II rules for waste treatment facilities; register duties under other legislation and the compost diary of art. 5.2.2.3.4 are not affected."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-0e6d832e1b3f19f7fdf3c6c4 (cited by lk-82289a70-5bd6-40c2-a446-d272a7c49b16)

```text
ART. 5.2.2.3.1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen, vermeld in de subrubrieken 2.2.3, a), b) en c) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-82289a705bd600c29446d272 (cited by lk-82289a70-5bd6-40c2-a446-d272a7c49b16)

```text
ART. 5.2.2.3.2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-vlarem-ii-1995 p-77429acdab900d1a1e5f00cd (context by lk-82289a70-5bd6-40c2-a446-d272a7c49b16)

```text
ART. 5.2.2.3.4. (vanaf 2009-03-01)
De exploitant houdt een compostdagboek bij met vermelding van gegevens inzake temperatuurmetingen, data van het omzetten en afoogsten.
```

### flemish-vlarem-ii-1995 p-783ef937ceb5564dc2b2c54b (context by lk-82289a70-5bd6-40c2-a446-d272a7c49b16)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```


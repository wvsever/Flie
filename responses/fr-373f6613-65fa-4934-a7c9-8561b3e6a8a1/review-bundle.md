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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at 336d42bee4ea7340ba7f9d0db5c2a169424feda6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 336d42bee4ea7340ba7f9d0db5c2a169424feda6"
 }
]
```

## lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e

- inputSha256: `58a1499ee5ee9523b695985927ea2476d91be5a13e5e388702d4daffac89babb`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-f5d0c1bcb437888ef9852571 (context), flemish-soil-decree-2006/p-e354834b6aef262b42c395a0 (cited), flemish-soil-decree-2006/p-4b3e197738f65128461ebd22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e","kind":"deadline","title":"OVAM decision administrative appeal deadline and decision copy","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd."}],"actor":{"text":"Appellant under article 153 regime","evidenceIds":["e1","e2"]},"action":{"text":"Archived version requires appeal within thirty days of notification, by registered letter or against receipt, with copy of contested decision; verify current procedural channels.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 154. (Codex version 1548629; publisher start 2026-08-20T00:00:00, end 2999-12-31T00:00:00). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 154, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8835da77-d01d-4815-9d40-46e43d64647e

- inputSha256: `94b5056975788371be0aba96eaa32e1dd79623b3aac1b4c53f777c837e0ec4b1`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-047f3d9906679d60bc8da3a8 (context), flemish-soil-decree-2006/p-94513e3a5fa0211579cf3471 (cited), flemish-soil-decree-2006/p-b01a9a10a624bb0e26a21a06 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8835da77-d01d-4815-9d40-46e43d64647e","kind":"obligation","title":"Soil certificate before expropriation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-94513e3a5fa0211579cf3471","versionId":"1315784","versionStart":"2018-01-01","quote":"De overheid die van plan is over te gaan tot onteigening vraagt bij de OVAM een bodemattest aan betreffende de gronden die ze wil onteigenen."}],"actor":{"text":"Authority planning expropriation","evidenceIds":["e1"]},"action":{"text":"Request soil certificate from OVAM for land intended for expropriation.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 119. (Codex version 1315784; publisher start 2018-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 119, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8bd6d559-2c0d-40f6-97e2-606ca919ac78

- inputSha256: `8a8f52eb9585f983df7d7009af42cd0c3b38ea7722b885e0fcda8ba6b6acdd1f`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-f04e2d01c5de1b6da138b98f (context), flemish-soil-decree-2006/p-047f3d9906679d60bc8da3a8 (cited), flemish-soil-decree-2006/p-94513e3a5fa0211579cf3471 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8bd6d559-2c0d-40f6-97e2-606ca919ac78","kind":"exception","title":"OVAM recovery cost exceeds recoverable sum","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-047f3d9906679d60bc8da3a8","versionId":"1280395","versionStart":"2016-01-08","quote":"In afwijking van artikel 160 kan de OVAM beslissen af te zien van verhaal als de verhaalkosten groter zijn dan het terug te vorderen bedrag."}],"actor":{"text":"OVAM","evidenceIds":["e1"]},"action":{"text":"May waive recovery under article 160 when recovery costs exceed amount recoverable.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 160bis. (Codex version 1280395; publisher start 2016-01-08T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-01-08","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 160bis, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9609c0b7-a12c-4506-ab67-a2801deaeb8c

- inputSha256: `d578e9f2d2418cd88ac3e85ab42526010a0954c2e3da5add8409dde7d80d5046`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (context), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (cited), flemish-soil-decree-2006/p-a31db5d01b7746f20ac2ad78 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9609c0b7-a12c-4506-ab67-a2801deaeb8c","kind":"exception","title":"Municipal merger risk land transfer exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-743fb1bd6d5a1f144d8aee4c","versionId":"1510478","versionStart":"2024-07-20","quote":"§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-743fb1bd6d5a1f144d8aee4c","versionId":"1510478","versionStart":"2024-07-20","quote":"De nieuwe gemeente voert de volgende verplichtingen uit na de samenvoeging van de gemeenten:"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-743fb1bd6d5a1f144d8aee4c","versionId":"1510478","versionStart":"2024-07-20","quote":"1° de uitvoering van een oriënterend bodemonderzoek op de overgedragen risicogronden en de indiening van het verslag ervan bij de OVAM. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag ervan wordt bij de OVAM ingediend binnen drie jaar na de datum van de samenvoeging van de gemeenten;"}],"actor":{"text":"New municipality in qualifying merger","evidenceIds":["e1","e2","e3"]},"action":{"text":"Risk land may transfer before article 102–115 obligations are satisfied; exploratory investigation and submission to OVAM within three years after merger, alongside remaining statutory obligations.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 102bis. (Codex version 1510478; publisher start 2024-07-20T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 102bis, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a

- inputSha256: `fdc7800b2b0e1da820f120de555ac337a7f7a05d63a00524683f7b9fb3132761`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-47508d24e8eae53c94900b3f (cited), flemish-soil-decree-2006/p-0c0cfb95a2a0823e42904836 (cited), flemish-soil-decree-2006/p-ea1a58badfaa4f98e8fc4c87 (context), flemish-soil-decree-2006/p-430f97f28b94b954065538c2 (context), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-soil-decree-2006/p-e287476522d8097d5552494e (cited), flemish-soil-decree-2006/p-5c46604dca28804611dffb53 (cited), flemish-soil-decree-2006/p-62457d9634bc24cb84cc34b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a","kind":"exception","title":"Soil Decree art. 137 (version from 1 April 2019): the chapter on the use and traceability of soil materials does not apply to primary surface minerals, minerals extracted in gravel-extraction areas, imported minerals extracted in their natural state as a geological deposit, and dredging or clearing sediment returned to the watercourse it came from","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op:"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"1° primaire oppervlaktedelfstoffen als vermeld in het decreet van 4 april 2003 betreffende de oppervlaktedelfstoffen;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"2° delfstoffen die in grindwinningsgebieden volgens het decreet van 14 juli 1993 tot oprichting van het Grindfonds en tot regeling van de grondwinning ontgonnen worden;"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"3° ingevoerde minerale delfstoffen die als geologische afzetting in hun natuurlijke staat ontgonnen worden;"},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-0c0cfb95a2a0823e42904836","versionId":"1329973","versionStart":"2019-04-01","quote":"4° bagger- en ruimingsspecie die wordt teruggestort in de waterloop waaruit ze afkomstig is als vermeld in rubriek 2.3.7, b), van de indelingslijst, vermeld in artikel 5.5.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-47508d24e8eae53c94900b3f","versionId":"1329972","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen het gebruik en de traceerbaarheid van bodemmaterialen, gereinigde bodemmaterialen en bodemmaterialen waarop een fysische scheiding wordt toegepast."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-e287476522d8097d5552494e","versionId":"1505113","versionStart":"2024-06-22","quote":"33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;"},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-5c46604dca28804611dffb53","versionId":"1505113","versionStart":"2024-06-22","quote":"34° uitgegraven bodem: bodemmateriaal dat afkomstig is van de uitgraving van de bodem;"}],"actor":{"text":"Anyone who uses, supplies or moves the listed materials, such as an earthworks or dredging contractor or a supplier of natural sand or gravel; the article names materials, not persons.","evidenceIds":["e1","e6"]},"action":{"text":"Is not subject, for these materials, to the provisions of the Soil Decree chapter on the use and traceability of soil materials.","evidenceIds":["e1","e6"]},"conditions":[{"text":"The material is one of: (1°) primary surface minerals as referred to in the decree of 4 April 2003 on surface minerals; (2°) minerals extracted in gravel-extraction areas under the decree of 14 July 1993; (3°) imported minerals extracted in their natural state as a geological deposit; (4°) dredging or clearing sediment returned to the watercourse it came from, as referred to in rubric 2.3.7, b) of the classification list.","evidenceIds":["e2","e3","e4","e5"]},{"text":"The exclusion matters where the material could otherwise be a soil material: excavated soil, dredging sediment, clearing sediment, soil slurry (grondbrij) or bentonite sludge; excavated soil is any soil material that comes from excavating the soil.","evidenceIds":["e7","e8"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 137 is quoted in Codex version 1329973 (from 1 April 2019), without an end date and without an archived future version; earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The definitions of 'primaire oppervlaktedelfstoffen' (decree of 4 April 2003) and of the gravel-extraction areas (decree of 14 July 1993) are not archived; which batches fall under 1° and 2° is unknown here. Soil excavated on a building site does not become a primary surface mineral by this text alone; whether it can be one under the 2003 decree was not determined.","Rubric 2.3.7, b) was read in the archived VLAREM II annex 1 (version from 3 November 2026): it lists the return of dredging or clearing sediment to the watercourse it came from as class 2. So the exclusion of point 4° does not mean that the activity needs no environmental permit.","VLAREBO (chapter on the use of soil materials, arts. 158 ff.) lays down the detailed rules. Art. 159 VLAREBO does not repeat the exclusion; that it carries over to those rules follows from their basis in art. 138 of the same decree chapter and is an inference, not a quotation.","The exclusion concerns only this chapter. The soil investigation and remediation rules of the decree, the rules on waste and materials and the product rules are not affected by this text.","Negative scenario: ordinary excavated soil, or sediment brought to land or to another watercourse, is not excluded by art. 137.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e7","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f4c4d5c-54a0-4959-84b5-420f9347efc6

- inputSha256: `eff15ec272e8f4dc05a4e70661f624949122b4f6579e37869fbda3dce6aad0dd`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-aefb6bd43d8fda833c42ed90 (context), flemish-soil-decree-2006/p-657fedf252e783660f96e75e (cited), flemish-soil-decree-2006/p-ca3d0aa2bc6ff3dc3c984d42 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f4c4d5c-54a0-4959-84b5-420f9347efc6","kind":"reference","title":"Transferability and expiry of soil exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-657fedf252e783660f96e75e","versionId":"1124467","versionStart":"2009-02-14","quote":"De Vlaamse Regering kan nadere regelen vaststellen betreffende de overdraagbaarheid en het verval van de vrijstelling van de verplichtingen, vermeld in artikel 104."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May prescribe transferability and expiry rules for exemption from article 104 obligations.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 107. (Codex version 1124467; publisher start 2009-02-14T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-02-14","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 107, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a9bf7ebf-34f8-4aa7-882b-53c5e3e63098

- inputSha256: `2d8cd439a23114d7879bd99d50a8c9618e56a44d9e8be3ddf72ff3f41905fc78`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-7e9c803f27d5726fe378b9f5 (context), flemish-soil-decree-2006/p-b3e0cb660bbb4244bdd9bebc (cited), flemish-soil-decree-2006/p-86b8a28778da001d4911a19b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9bf7ebf-34f8-4aa7-882b-53c5e3e63098","kind":"reference","title":"OVAM ex officio remediation after responsible-party exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-b3e0cb660bbb4244bdd9bebc","versionId":"1505153","versionStart":"2024-06-22","quote":"De OVAM kan beslissen om ambtshalve een beschrijvend bodemonderzoek, bodemsanering of de andere maatregelen, vermeld in afdelingen III en VI van hoofdstuk VI, uit te voeren, als de exploitant, gebruiker en eigenaar van de gronden waar de bodemverontreiniging tot stand kwam niet gehouden is om een beschrijvend bodemonderzoek of bodemsanering uit te voeren krachtens de bepalingen van artikel 12 of 23, artikel 105 of 110, of artikel 133. Als de eigenaar krachtens de voormelde bepalingen voor een deel van de bodemverontreiniging van de saneringsplicht vrijgesteld is, kan de OVAM beslissen om voor dat deel van de bodemverontreiniging ambtshalve een beschrijvend bodemonderzoek, bodemsanering of de andere maatregelen, vermeld in titel III, hoofdstuk VI, afdeling III en VI, uit te voeren.Vooraleer de beslissing te nemen om de bodemsanering voor de betreffende bodemverontreiniging ambtshalve uit te voeren, kan de OVAM op basis van het verslag van het beschrijvend bodemonderzoek de persoon die de betreffende bodemverontreiniging heeft veroorzaakt of de rechtsopvolgers van die persoon, aanmanen om de bodemsanering of de andere maatregelen, vermeld in afdeling III en VI van hoofdstuk VI, uit te voeren binnen de door haar bepaalde termijn. Alle belanghebbenden kunnen tegen de aanmaning van de OVAM beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155."}],"actor":{"text":"OVAM","evidenceIds":["e1"]},"action":{"text":"May decide ex officio descriptive investigation, remediation or other specified measures where operator, user and owner are not required to perform them under listed exemption provisions.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 157. (Codex version 1505153; publisher start 2024-06-22T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 157, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aeef87c6-9105-4fc2-badc-16385da2126c

- inputSha256: `a423cb002680e27840266690463eb6c1424abea81710e4d2e0441245dcb4445b`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-9609ae75e2d9cce960765652 (context), flemish-soil-decree-2006/p-671db25c4b4906867304aacf (cited), flemish-soil-decree-2006/p-3e1e67f8a595e9e6ed4652cf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aeef87c6-9105-4fc2-badc-16385da2126c","kind":"reference","title":"Remediation project environmental screening governing procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-671db25c4b4906867304aacf","versionId":"1535204","versionStart":"2025-12-01","quote":"§ 1. Als het bodemsaneringsproject activiteiten omvat waarvoor met toepassing van artikel 4.3.3, §1, 2°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid een project-m.e.r.-screening moet worden opgesteld, gelden in afwijking van artikel 4.3.6, van het voormelde decreet, de bepalingen, vastgesteld bij en krachtens dit decreet."}],"actor":{"text":"Person preparing soil remediation project","evidenceIds":["e1"]},"action":{"text":"If project activities require screening under cited environmental provision, the provisions established by and under the Soil Decree govern by derogation from cited general environmental rule.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 47bis. (Codex version 1535204; publisher start 2025-12-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 47bis, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b374a34a-3ba2-4bf5-a129-8ead02d482bb

- inputSha256: `65141d73570c590f76c3b90a6e5b71883286ac3937faf0c72b12a03103e9180d`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-b01a9a10a624bb0e26a21a06 (context), flemish-soil-decree-2006/p-3e1411dcfa159f0f3fa3787e (cited), flemish-soil-decree-2006/p-4fdadd023277946bea214c77 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b374a34a-3ba2-4bf5-a129-8ead02d482bb","kind":"reference","title":"OVAM remediation conformity certificate conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-3e1411dcfa159f0f3fa3787e","versionId":"1319824","versionStart":"2017-07-07","quote":"In het conformiteitsattest bepaalt de OVAM de voorwaarden waaronder de bodemsaneringswerken moeten worden uitgevoerd. Deze voorwaarden beogen de bescherming van mens en milieu en de verwezenlijking van een goede plaatselijke aanleg."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-3e1411dcfa159f0f3fa3787e","versionId":"1319824","versionStart":"2017-07-07","quote":"De OVAM kan bij het bepalen van de voorwaarden in het conformiteitsattest voor het bodemsaneringsproject in individuele gevallen en op gemotiveerd verzoek afwijken van de voorwaarden, opgelegd door of krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, op voorwaarde dat het bodemsaneringsproject:\n1° in overeenstemming is met de goede plaatselijke aanleg;\n2° voorziet in een gelijkwaardige bescherming van mens en milieu."}],"actor":{"text":"OVAM","evidenceIds":["e1"]},"action":{"text":"Sets remediation work conditions in conformity certificate to protect humans and environment and achieve good local planning.","evidenceIds":["e1"]},"exceptions":[{"text":"When determining conformity-certificate conditions for a soil remediation project, OVAM may, in an individual case and on a reasoned request, derogate from conditions imposed by or under the specified environmental decree Title V and VCRO only if the project both conforms to good local planning and provides equivalent protection of people and the environment. This is discretionary, not automatic.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 52. (Codex version 1319824; publisher start 2017-07-07T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","2026-12-14 targeted correction: evidence e1 now supports only the core action; e2 states the expressly limited derogation power within that same decision. Article 59 applies arts. 52–53 correspondingly; its separate scope is not asserted here. No entitlement to a derogation or exemption from other permits is inferred."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-07-07","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 52, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-soil-decree-2006 p-f5d0c1bcb437888ef9852571 (context by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
§ 4. De uitspraak wordt op de wijze, vastgesteld krachtens artikel 51, bekendgemaakt.
```

### flemish-soil-decree-2006 p-e354834b6aef262b42c395a0 (cited by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet.
Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd.
```

### flemish-soil-decree-2006 p-4b3e197738f65128461ebd22 (context by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
§ 2. Binnen een termijn van veertien dagen na ontvangst van het beroep wordt de indiener van het beroep door de Vlaamse Regering of de daartoe gemachtigde ambtenaar in kennis gesteld over de ontvankelijkheid van het beroep.
```

### flemish-soil-decree-2006 p-047f3d9906679d60bc8da3a8 (cited by lk-8835da77-d01d-4815-9d40-46e43d64647e, lk-8bd6d559-2c0d-40f6-97e2-606ca919ac78)

```text
In afwijking van artikel 160 kan de OVAM beslissen af te zien van verhaal als de verhaalkosten groter zijn dan het terug te vorderen bedrag.
```

### flemish-soil-decree-2006 p-94513e3a5fa0211579cf3471 (cited by lk-8835da77-d01d-4815-9d40-46e43d64647e, lk-8bd6d559-2c0d-40f6-97e2-606ca919ac78)

```text
De overheid die van plan is over te gaan tot onteigening vraagt bij de OVAM een bodemattest aan betreffende de gronden die ze wil onteigenen.
De onteigening van een grond waarop blijkens het Grondeninformatieregister bodemverontreiniging tot stand gekomen is waarvoor het saneringscriterium, vermeld in artikel 9 of 19, overschreden is, heeft van rechtswege de volgende gevolgen:
1° een eventuele bestaande saneringsplicht voor die bodemverontreiniging vervalt op het ogenblik van de onteigening;
2° de onteigenende overheid wordt saneringsplichtig voor die bodemverontreiniging op het ogenblik van de onteigening. Dit is niet het geval als de personen, vermeld in artikel 11 en 21, vóór de onteigening vrijstelling van saneringsplicht hebben bekomen voor die bodemverontreiniging.
Voor de bodemverontreiniging, vermeld in het tweede lid, die op het ogenblik van de onteigening niet in het Grondeninformatieregister opgenomen is, ontstaat de saneringsplicht of wordt de saneringsplicht gevestigd na de onteigening overeenkomstig artikel 9 en 11 of artikel 19 en 22.
```

### flemish-soil-decree-2006 p-b01a9a10a624bb0e26a21a06 (context by lk-8835da77-d01d-4815-9d40-46e43d64647e, lk-b374a34a-3ba2-4bf5-a129-8ead02d482bb)

```text
Om redenen van bodembescherming kunnen het Vlaamse Gewest, de provincies en de gemeenten onroerende goederen verwerven door onteigening voor het algemeen nut.
```

### flemish-soil-decree-2006 p-f04e2d01c5de1b6da138b98f (context by lk-8bd6d559-2c0d-40f6-97e2-606ca919ac78)

```text
§ 2. De Vlaamse Regering wijst die waterbodems met een ernstige bodemverontreiniging aan, evenals de gronden die verontreinigd zijn ten gevolge van de verspreiding van de verontreiniging van de waterbodem of het oppervlaktewater, waar bodemsanering prioritair moet plaatsvinden. De Vlaamse Regering kan zich bij de prioriteitsbepaling baseren op de stroomgebiedbeheerplannen, vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid.
```

### flemish-soil-decree-2006 p-b456f89019a75ff3a172411b (context by lk-9609c0b7-a12c-4506-ab67-a2801deaeb8c)

```text
Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1: de gebruiker van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en waarin het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
In afwijking van het eerste lid rust de verplichting tot bodemsanering van rechtswege op de persoon die door de OVAM is aangemaand om een beschrijvend bodemonderzoek uit te voeren als dat bodemonderzoek een ernstige historische bodemverontreiniging tot stand gekomen op de betreffende grond aantoont, met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23. Als de aangemaande persoon conform artikel 23 na het beschrijvend bodemonderzoek vrijstelling van de verplichting tot bodemsanering verkrijgt die van rechtswege op hem rust, herneemt de OVAM haar bevoegdheid, vermeld in het eerste en tweede lid. Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt.
```

### flemish-soil-decree-2006 p-743fb1bd6d5a1f144d8aee4c (cited by lk-9609c0b7-a12c-4506-ab67-a2801deaeb8c)

```text
§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan.
De nieuwe gemeente voert de volgende verplichtingen uit na de samenvoeging van de gemeenten:
1° de uitvoering van een oriënterend bodemonderzoek op de overgedragen risicogronden en de indiening van het verslag ervan bij de OVAM. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag ervan wordt bij de OVAM ingediend binnen drie jaar na de datum van de samenvoeging van de gemeenten;
2° als conform artikel 104, §1, of artikel 109, §1, een beschrijvend bodemonderzoek noodzakelijk is: de uitvoering van het beschrijvend bodemonderzoek en de indiening van het verslag ervan bij de OVAM binnen de termijn die de OVAM bepaalt;
3° als conform artikel 104, §2, of artikel 109, §2, bodemsanering noodzakelijk is: de uitvoering van de bodemsanering binnen de termijn die de OVAM bepaalt.
Binnen één jaar na de samenvoeging van de gemeenten maakt de nieuwe gemeente een inventaris op van al haar risicogronden die vallen onder de respectieve verplichtingen, vermeld in het tweede lid, en bezorgt ze de inventaris aan de OVAM.
```

### flemish-soil-decree-2006 p-a31db5d01b7746f20ac2ad78 (context by lk-9609c0b7-a12c-4506-ab67-a2801deaeb8c)

```text
§2. Paragraaf 1 is van overeenkomstige toepassing op de overdracht van risicogronden van de openbare centra voor maatschappelijk welzijn van de samengevoegde gemeenten aan het nieuwe openbaar centrum voor maatschappelijk welzijn van de nieuwe gemeente.
```

### flemish-soil-decree-2006 p-47508d24e8eae53c94900b3f (cited by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
De bepalingen van dit hoofdstuk regelen het gebruik en de traceerbaarheid van bodemmaterialen, gereinigde bodemmaterialen en bodemmaterialen waarop een fysische scheiding wordt toegepast.
```

### flemish-soil-decree-2006 p-0c0cfb95a2a0823e42904836 (cited by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
De bepalingen van dit hoofdstuk zijn niet van toepassing op:
1° primaire oppervlaktedelfstoffen als vermeld in het decreet van 4 april 2003 betreffende de oppervlaktedelfstoffen;
2° delfstoffen die in grindwinningsgebieden volgens het decreet van 14 juli 1993 tot oprichting van het Grindfonds en tot regeling van de grondwinning ontgonnen worden;
3° ingevoerde minerale delfstoffen die als geologische afzetting in hun natuurlijke staat ontgonnen worden;
4° bagger- en ruimingsspecie die wordt teruggestort in de waterloop waaruit ze afkomstig is als vermeld in rubriek 2.3.7, b), van de indelingslijst, vermeld in artikel 5.5.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-soil-decree-2006 p-ea1a58badfaa4f98e8fc4c87 (context by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
§ 1. De Vlaamse Regering is bevoegd om een rechtspersoon te erkennen als bodembeheerorganisatie, tussentijdse opslagplaats, grondreinigingscentrum of inrichting voor de opslag en behandeling van bagger- en ruimingsspecie voor het uitvoeren van de taken met betrekking tot de procedure voor het traceren van bodemmaterialen, vastgesteld door de Vlaamse Regering krachtens de bepalingen van artikel 138, § 1.
```

### flemish-soil-decree-2006 p-430f97f28b94b954065538c2 (context by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
De Vlaamse Regering kan subsidies toekennen aan een erkende bodemsaneringsorganisatie voor de gedeeltelijke financiering van de taken en de werkingskosten noodzakelijk om die taken uit te voeren inzake historische bodemverontreiniging die is veroorzaakt door de activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht. De subsidies kunnen ook worden toegekend voor door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten voor beschrijvende bodemonderzoeken of bodemsaneringen voor dergelijke historische bodemverontreiniging, volgens de voorwaarden die de Vlaamse Regering vaststelt.
Het eerste lid is van overeenkomstige toepassing op de gemengde bodemverontreiniging die is veroorzaakt door de activiteit waarvoor een erkende bodemsaneringsorganisatie is opgericht, en waarop de bepalingen voor historische bodemverontreiniging van toepassing zijn conform artikel 27, § 2.
De Vlaamse Regering stelt de nadere regels voor de subsidies vast.
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (context by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
16° ...;
17° gebruiker :
a) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;
b) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
18° overdracht van gronden :
a) de overdracht onder levenden van het eigendomsrecht op een grond;
b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;
c) het aangaan of het beëindigen van een concessie op een grond;
d) de overdracht van het eigendomsrecht op een grond en de beëindiging van een recht als vermeld in b) of c), ingevolge de ontbinding van een rechtspersoon;
e) de overdracht onder levenden van een recht als vermeld in b) of c) ;
f) de fusie van rechtspersonen, de splitsing van rechtspersonen en de met fusie of splitsing gelijkgestelde verrichtingen waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan eigenaar is van grond of houder is van een recht als vermeld in b) of c) ;
g) de inbreng of de overdracht van een algemeenheid of een bedrijfstak, voor zover daartoe een recht als vermeld in a), b) of c), behoort;
h) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :
a) de inbreng in een gemeenschappelijk huwelijksvermogen van een recht, als vermeld in het eerste lid, a), b) of c) ;
b) de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot nutsleidingen, en de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot aanhorigheden van nutsleidingen, voor zover in die aanhorigheden geen risico-inrichting gevestigd is of was;
c) de overdracht, het vestigen of het aangaan van een recht als vermeld in het eerste lid, met betrekking tot een grond uitsluitend voor het oprichten of het gebruik van een opstal die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°, en het beëindigen van een recht als vermeld in het eerste lid, met betrekking tot een grond waarop in het kader van dat recht uitsluitend een opstal gevestigd is of was die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°;
d) de onteigening van gronden;
19° overeenkomsten betreffende de overdracht van gronden : alle overeenkomsten die een overdracht van grond in de zin van 18° tot voorwerp hebben, evenals :
a) de inbreng in een rechtspersoon van een recht als vermeld in 18°, eerste lid, a), b) of c) ;
```

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (cited by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
b) het fusievoorstel en splitsingsvoorstel waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan, eigenaar is van grond of houder is van een recht als vermeld in 18°, eerste lid, b) of c) ;
c) het voorstel van inbreng of overdracht van algemeenheid of van inbreng of overdracht van een bedrijfstak, voor zover daartoe een recht als vermeld in 18°, eerste lid, a), b) of c), behoort;
d) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
20° behandelen van bodemverontreiniging : wegnemen, neutraliseren, immobiliseren, isoleren of afschermen van de bodemverontreiniging;
21° bodemsanering : behandelen van bodemverontreiniging door :
a) het opstellen van een bodemsaneringsproject of een beperkt bodemsaneringsproject;
b) het uitvoeren van bodemsaneringswerken;
c) het uitvoeren van een eindevaluatieonderzoek;
22° bodemsaneringswerken : werken ter uitvoering van een bodemsaneringsproject of van een beperkt bodemsaneringsproject;
23°...;
24° voorzorgsmaatregelen : maatregelen om mens of milieu tijdelijk te beschermen tegen de risico's van de bodemverontreiniging in afwachting van bodemsaneringswerken;
25° nazorg : maatregelen van bewaking, controle en zo nodig herstel om de mens of het milieu te blijven beschermen tegen de risico's van bodemverontreiniging na bodemsanering;
26° schadegeval : onvoorziene gebeurtenis die aanleiding geeft tot bodemverontreiniging;
27° rechtsvoorganger : rechtspersoon die rechtstreeks of onrechtstreeks verbonden is met een andere rechtspersoon door wettelijke rechtsopvolging, via fusie, splitsing, met fusie of splitsing gelijkgestelde verrichtingen, inbreng of overdracht van een algemeenheid, inbreng of overdracht van een bedrijfstak, of enige gelijkaardige rechtsfiguur. De vroegere waterbeheerder van een onbevaarbare waterloop wordt geacht rechtsvoorganger te zijn van de huidige waterbeheerder als laatstgenoemde waterbeheerder is geworden als gevolg van de herindeling van de waterloop op grond van een rangschikkingsbesluit overeenkomstig artikel 4 of 4bis van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
28° gemandateerde : diegene die op grond van een lastgeving of een gerechtelijke beslissing bevoegd is om handelingen te stellen met betrekking tot het onroerend vermogen van de aangewezen persoon;
29° code van goede praktijk : door de OVAM aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen vermeld in dit decreet;
30° bodemsaneringsdeskundige : onafhankelijke deskundige erkend met toepassing van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
31° ...;
32° vermengde bodemverontreiniging: de bodemverontreiniging waarvoor verschillende personen als saneringsplichtige werden aangewezen, en waarbij niet exact kan worden bepaald voor welk deel van de bodemverontreiniging elke plichtige saneringsplichtig is, of waarbij dat wel kan worden bepaald, maar het niet mogelijk is om door het gebruik van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, voor elk deel van de bodemverontreiniging een afzonderlijk beschrijvend bodemonderzoek of een afzonderlijke bodemsanering uit te voeren;
33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;
```

### flemish-soil-decree-2006 p-5c46604dca28804611dffb53 (cited by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
34° uitgegraven bodem: bodemmateriaal dat afkomstig is van de uitgraving van de bodem;
35° baggerspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van bevaarbare waterlopen die behoren tot het openbare hydrografische net, of van de aanleg van nieuwe waterinfrastructuur, met inbegrip van kanalen, havens en dokken;
36° ruimingsspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van oppervlaktewateren als vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid en geen baggerspecie is;
37° grondbrij: bodemmateriaal dat afkomstig is van het triëren en het wassen van gewassen uit de volle grond;
38° bentonietslib: mengsel van uitgegraven bodem en bentoniet dat afkomstig is van toepassingen bij grond- en putboringen en grondwerken.
39° algemene verordening gegevensbescherming: de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming);
40° beheerder van de waterbodem:
a) de rechtspersoon die door of krachtens een wet of een decreet verantwoordelijk is voor het beheer van het oppervlaktewater, zoals gedefinieerd in artikel 1.1.3, §2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, waarvan de bodem de waterbodem vormt;
b) bij gebrek aan rechtspersoon als vermeld in punt a), of als die rechtspersoon op basis van artikel 133 vrijstelling van de verplichting tot bodemsanering heeft bekomen: de natuurlijke persoon of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op de waterbodem, met uitzondering van de eigenaar.
Als de rechtspersoon, vermeld in punt a), voor een deel van de bodemverontreiniging vrijstelling van de verplichting tot bodemsanering heeft bekomen, wordt de natuurlijke persoon of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op de waterbodem, met uitzondering van de eigenaar, voor dat deel van de bodemverontreiniging als beheerder van de waterbodem beschouwd;
c) bij gebrek aan rechtspersoon als vermeld in punt a) en gebruiker als vermeld in punt b), of als die personen vrijstelling van de verplichting tot bodemsanering hebben bekomen: de eigenaar van de waterbodem.
Als de rechtspersoon, vermeld in punt a), en de persoon, vermeld in punt b), voor een deel van de bodemverontreiniging vrijstelling van de verplichting tot bodemsanering hebben bekomen, wordt de eigenaar van de waterbodem voor dat deel van de bodemverontreiniging als beheerder van de waterbodem beschouwd.
```

### flemish-soil-decree-2006 p-62457d9634bc24cb84cc34b9 (context by lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

```text
§1. De OVAM maakt informatie uit het grondeninformatieregister en informatie over zorgzaam beheer van bodems via een bodemverontreinigingsverkenner en bodemverontreinigingsfiches toegankelijk.
De informatie uit het grondeninformatieregister, vermeld in het eerste lid, heeft onder meer betrekking op de volgende elementen:
1° de ligging van gronden;
2° de bodemkwaliteit van gronden;
3° informatie over de bescherming van mens en milieu tegen de risico’s van bodemverontreiniging;
4° de onderliggende data van de informatie, vermeld in punt 2° en 3°.
```

### flemish-soil-decree-2006 p-aefb6bd43d8fda833c42ed90 (context by lk-9f4c4d5c-54a0-4959-84b5-420f9347efc6)

```text
De Vlaamse Regering stelt nadere regelen vast betreffende de behandeling van de aanvraag tot vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren. De Vlaamse Regering kan nadere regelen vaststellen betreffende de stukken die, op straffe van onontvankelijkheid van de aanvraag, bij het gemotiveerd standpunt, vermeld in artikel 105, § 1, moeten worden gevoegd.
```

### flemish-soil-decree-2006 p-657fedf252e783660f96e75e (cited by lk-9f4c4d5c-54a0-4959-84b5-420f9347efc6)

```text
De Vlaamse Regering kan nadere regelen vaststellen betreffende de overdraagbaarheid en het verval van de vrijstelling van de verplichtingen, vermeld in artikel 104.
```

### flemish-soil-decree-2006 p-ca3d0aa2bc6ff3dc3c984d42 (context by lk-9f4c4d5c-54a0-4959-84b5-420f9347efc6)

```text
Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in artikel 104 en 105, een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-7e9c803f27d5726fe378b9f5 (context by lk-a9bf7ebf-34f8-4aa7-882b-53c5e3e63098)

```text
In geval van een vrijstelling van de onderzoeksplicht, vermeld in artikel 31, § 1, kan de OVAM beslissen om ambtshalve een oriënterend bodemonderzoek uit te voeren of de grond op te nemen in een site met het oog op de uitvoering van een siteonderzoek.
De vrijstelling van de bodemonderzoeksverplichting, vermeld in artikel 31, §1 en §2, die de eigenaar of de verwerver krachtens artikel 31, §3 of §4, heeft verkregen, vervalt van rechtswege voor de betrokken eigenaar of verwerver bij vast- stelling conform artikel 172 dat hij geen gevolg geeft aan het bevel van de OVAM, vermeld in artikel 171. In dat geval heeft de betrokken eigenaar of verwerver van rechtswege de verplichting om het oriënterend bodemonderzoek uit te voeren binnen de door OVAM bepaalde termijn.
```

### flemish-soil-decree-2006 p-b3e0cb660bbb4244bdd9bebc (cited by lk-a9bf7ebf-34f8-4aa7-882b-53c5e3e63098)

```text
De OVAM kan beslissen om ambtshalve een beschrijvend bodemonderzoek, bodemsanering of de andere maatregelen, vermeld in afdelingen III en VI van hoofdstuk VI, uit te voeren, als de exploitant, gebruiker en eigenaar van de gronden waar de bodemverontreiniging tot stand kwam niet gehouden is om een beschrijvend bodemonderzoek of bodemsanering uit te voeren krachtens de bepalingen van artikel 12 of 23, artikel 105 of 110, of artikel 133. Als de eigenaar krachtens de voormelde bepalingen voor een deel van de bodemverontreiniging van de saneringsplicht vrijgesteld is, kan de OVAM beslissen om voor dat deel van de bodemverontreiniging ambtshalve een beschrijvend bodemonderzoek, bodemsanering of de andere maatregelen, vermeld in titel III, hoofdstuk VI, afdeling III en VI, uit te voeren.Vooraleer de beslissing te nemen om de bodemsanering voor de betreffende bodemverontreiniging ambtshalve uit te voeren, kan de OVAM op basis van het verslag van het beschrijvend bodemonderzoek de persoon die de betreffende bodemverontreiniging heeft veroorzaakt of de rechtsopvolgers van die persoon, aanmanen om de bodemsanering of de andere maatregelen, vermeld in afdeling III en VI van hoofdstuk VI, uit te voeren binnen de door haar bepaalde termijn. Alle belanghebbenden kunnen tegen de aanmaning van de OVAM beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
Als een grond die het voorwerp uitmaakt van een ambtshalve bodemsanering, door de OVAM in de periode tussen de beslissing tot ambtshalve uitvoering van het beschrijvend bodemonderzoek of de bodemsanering en de aflevering van de eindverklaring voor de ambtshalve bodemsanering in het kader van een voorlopig of definitief vast- gesteld ruimtelijk uitvoeringsplan of bijzonder plan van aanleg een bestemming krijgt waardoor met toepassing van artikel 10, § 2, of artikel 21, § 1, een aangepast saneringsdoel op de bodemsanering van toepassing wordt, worden de eventuele meerkosten van de ambtshalve uitvoering van de bodemsanering vanwege de toepassing van het aan- gepaste saneringsdoel ge(pre)financierd door de persoon die eigenaar is van die grond op het moment van de definitieve vaststelling van het ruimtelijk uitvoeringsplan of het bijzonder plan van aanleg.
De vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren die de exploitant, gebruiker, eigenaar of de verwerver krachtens de bepalingen van het Bodemdecreet heeft verkregen, vervalt van rechtswege voor de betrokken exploitant, gebruiker, eigenaar of verwerver bij vaststelling conform artikel 172 dat hij geen gevolg geeft aan het bevel van de OVAM, vermeld in artikel 171. In dat geval heeft de betrokken exploitant, gebruiker, eigenaar of verwerver van rechtswege de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren binnen de door de OVAM bepaalde termijn.
```

### flemish-soil-decree-2006 p-86b8a28778da001d4911a19b (context by lk-a9bf7ebf-34f8-4aa7-882b-53c5e3e63098)

```text
§1. De gemeenten treden op als verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming in het kader van het beheer van de gemeentelijke inventaris, vermeld in artikel 7, en waar de burgemeester optreedt als bevoegde overheid bij schadegevallen, vermeld in artikel 75, tweede lid.
De verwerkingen door de gemeenten zijn noodzakelijk voor de vervulling van de taken van algemeen belang overeenkomstig artikel 6, eerste lid, e), van de algemene verordening gegevensbescherming.
```

### flemish-soil-decree-2006 p-9609ae75e2d9cce960765652 (context by lk-aeef87c6-9105-4fc2-badc-16385da2126c)

```text
§ 2. ...
```

### flemish-soil-decree-2006 p-671db25c4b4906867304aacf (cited by lk-aeef87c6-9105-4fc2-badc-16385da2126c)

```text
§ 1. Als het bodemsaneringsproject activiteiten omvat waarvoor met toepassing van artikel 4.3.3, §1, 2°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid een project-m.e.r.-screening moet worden opgesteld, gelden in afwijking van artikel 4.3.6, van het voormelde decreet, de bepalingen, vastgesteld bij en krachtens dit decreet.
```

### flemish-soil-decree-2006 p-3e1e67f8a595e9e6ed4652cf (context by lk-aeef87c6-9105-4fc2-badc-16385da2126c)

```text
§ 2. In het geval, vermeld in paragraaf 1, wordt in het bodemsaneringsproject een project- m.e.r.-screening opgenomen waarin voor de voorgenomen activiteiten, vermeld in paragraaf 1, wordt aangegeven of er al dan niet aanzienlijke effecten voor mens en milieu te verwachten zijn. De inhoud van de project-m.e.r.-screening wordt nader geregeld in de standaardprocedure voor het bodemsaneringsproject.
```

### flemish-soil-decree-2006 p-3e1411dcfa159f0f3fa3787e (cited by lk-b374a34a-3ba2-4bf5-a129-8ead02d482bb)

```text
In het conformiteitsattest bepaalt de OVAM de voorwaarden waaronder de bodemsaneringswerken moeten worden uitgevoerd. Deze voorwaarden beogen de bescherming van mens en milieu en de verwezenlijking van een goede plaatselijke aanleg. De OVAM kan bij het bepalen van de voorwaarden in het conformiteitsattest voor het bodemsaneringsproject in individuele gevallen en op gemotiveerd verzoek afwijken van de voorwaarden, opgelegd door of krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, op voorwaarde dat het bodemsaneringsproject:
1° in overeenstemming is met de goede plaatselijke aanleg;
2° voorziet in een gelijkwaardige bescherming van mens en milieu.
```

### flemish-soil-decree-2006 p-4fdadd023277946bea214c77 (context by lk-b374a34a-3ba2-4bf5-a129-8ead02d482bb)

```text
De bepalingen van artikel 54 zijn van overeenkomstige toepassing.
```


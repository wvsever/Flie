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
  "seconds": 11.6,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-55a0d7f3-109f-4cfe-9a49-d17a5fd6b53b

- inputSha256: `17495c1535352704dcdda1499b2da5cdc18d13583761c6704f6c881f98b8945d`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-367e5b093e4fd471f6feb8d6 (context), flemish-vlarebo-2007/p-3363fcbdc7befe524c99e751 (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55a0d7f3-109f-4cfe-9a49-d17a5fd6b53b","kind":"financial","title":"VLAREBO: fee for OVAM ex officio intervention","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3363fcbdc7befe524c99e751","versionId":"1356679","versionStart":"2019-04-01","quote":"De in gebreke blijvende plichtige of aansprakelijke persoon moet de verschuldigde retributie storten op het rekeningnummer van de OVAM met vermelding van zijn naam en de identificatie van de grond waarop het ambtshalve optreden van de OVAM betrekking heeft."}],"actor":{"text":"Defaulting obligated or liable person","evidenceIds":["e1"]},"action":{"text":"Pay fee to OVAM account with name and identification of the land to which OVAM ex officio intervention relates.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Codex version 1356679. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 221, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5ad870ce-8a2c-4fe2-ae17-16438461e650

- inputSha256: `664d526fa2270b980497f90751b3265486961c8ac03aa9b14901b0a4aa3f3e9d`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","kind":"definition","title":"VLAREBO: risk installation list and commencement split","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De lijst van risico-inrichtingen wordt vastgesteld als volgt:"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015."}],"actor":{"text":"Persons assessing risk installations","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Use Annex I for installations whose exploitation began before 1 June 2015 and column 8 of the specified classification list for those begun after 31 May 2015; the provision also includes firefighting exercises using PFAS-containing foam.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"exceptions":[{"text":"The provision excludes specified pre-11 February 1946 closures, statutory temporary and mobile activities, distinguishable functional waste surfacing and certain permitted soil-remediation installations; check full wording.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Unreviewed research from archived Codex version 1494946. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 21, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-82141ab7-c789-40fe-95bd-a9bcd96db281

- inputSha256: `bf81cd1aac51692351423c1e1fb9351ccaded23b10c92c9f1809b2341b460e9f`
- dependencyDigests: `{}`
- passages: flemish-supplementary-traffic-regulations-decree-2008-05-16/p-c4b5c293552bad510c250e43 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-acdcc323c1d8e63d83885564 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-028d9b04174da38322faa5a4 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-7e9fd63c04d80dd7c2e7af45 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-3e6ec4fb0300b26c5ccc4b00 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-012c9649bf4573273f082f6c (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-5566286e9ed06aec86bcb6e1 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-7e457991cce9dea11f8d2e0c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82141ab7-c789-40fe-95bd-a9bcd96db281","kind":"obligation","title":"Flemish decree of 16 May 2008 on supplementary traffic regulations, art. 8, third sentence (Codex Vlaanderen, article version from 5 April 2009): works in progress on the public road are marked by whoever carries out the works","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-acdcc323c1d8e63d83885564","versionId":"1108482","versionStart":"2009-04-05","quote":"Werken in uitvoering op de openbare weg worden aangeduid door degene die de werken uitvoert."},{"id":"e2","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-7e9fd63c04d80dd7c2e7af45","versionId":"1108475","versionStart":"2009-04-05","quote":"Dit decreet regelt een gewestaangelegenheid."},{"id":"e3","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-5566286e9ed06aec86bcb6e1","versionId":"1108489","versionStart":"2009-04-05","quote":"De Vlaamse Regering bepaalt de datum waarop dit decreet in werking treedt."}],"actor":{"text":"Whoever carries out works on the public road in the Flemish Region (for example a construction company).","evidenceIds":["e1","e2"]},"action":{"text":"Marks the works in progress on the public road.","evidenceIds":["e1"]},"timing":[{"text":"The decree entered into force on a date set by the Flemish Government (art. 15); the Codex document note gives 5 April 2009, and the Codex article versions start on 5 April 2009.","evidenceIds":["e3"]}],"limitations":["Quoted from the Codex Vlaanderen copy of the Flemish decree of 16 May 2008 on supplementary traffic regulations and the placing and cost of traffic signs (source flemish-supplementary-traffic-regulations-decree-2008-05-16); the version dates are Codex's article-version dates. The Codex document note says the decree entered into force on 5 April 2009 (decree of the Flemish Government of 23 January 2009, art. 7, Gazette 26 March 2009); that implementing decree and the Gazette were not read.","How works must be marked (signs, distances, lights, the road-works permit or signalling permit a road authority or municipality may require) is not in this decree and was not read: it is in the Highway Code, the ministerial decree on road signs and in municipal or regional rules. Whether the register entry REG-21d350fa-36ce-433c-9ee8-9e67afa27362 already covers these sources was not checked.","Who 'carries out the works' when a main contractor uses a subcontractor is not stated in the quoted text; contracts usually settle it, and that was not examined.","Arts. 7 and 10, first sentence, of the same decree (traffic signs are placed by the authority managing the road; the cost of placing, maintaining and renewing traffic signs is borne by the authority that placed them) are rules for road authorities, not conditions of this duty, and are not claimed here.","Art. 8 does not say who bears the cost of marking works in progress. The separate duty to mark an obstruction, with the road authority's fallback and cost recovery (art. 8, first two sentences, and art. 10, second sentence), is recorded in lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6.","LR5 improvement 2026-12-23: split from lk-141dd9e1-aef5-4ddb-ae25-59cef321576c, which the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026) found joined two duties with different triggers (works in progress and obstructions) and listed the road-authority rules of arts. 7 and 10, first sentence, as conditions; this record holds the works-marking duty only.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-141dd9e1-aef5-4ddb-ae25-59cef321576c","evidenceIds":["e1"],"note":"Atomic successor (art. 8, third sentence, works in progress) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-04-05","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 8, Art. 1, Art. 15, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a5f67aec-a297-4b74-adc9-d6d73a2b6e79

- inputSha256: `2350d7ebbde71f14aa85f8ab1a5694ea89224a0e30a2a45ebb837d1fe473a740`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-8881315440d742f4bfe95c7a (context), flemish-soil-decree-2006/p-d6a9228aef82a386affbb111 (cited), flemish-soil-decree-2006/p-6b8e210b7f4525e4e4c4908b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5f67aec-a297-4b74-adc9-d6d73a2b6e79","kind":"exception","title":"Risk land transfer exemption after fund admission","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-d6a9228aef82a386affbb111","versionId":"1368950","versionStart":"2019-04-07","quote":"In het kader van een overdracht van een risicogrond zijn de bepalingen van artikel 104 tot en met 115 niet van toepassing voor/op de bodemverontreiniging waarvoor het Fonds een aanvraag tot tussenkomst in het kader van titel III van het samenwerkingsakkoord van 25 juli 2018 ontvankelijk en volledig heeft verklaard."}],"actor":{"text":"Transferor of risk land with contamination accepted by fund","evidenceIds":["e1"]},"action":{"text":"Articles 104–115 do not apply to contamination for which fund declared intervention application admissible and complete under title III of cited cooperation agreement.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 82undecies. (Codex version 1368950; publisher start 2019-04-07T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-07","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 82undecies, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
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

## lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6

- inputSha256: `6e4fa4e17332b2adcfb27ba28775883242dbf8da6749a6b6cb5f70ed639d8dc5`
- dependencyDigests: `{}`
- passages: flemish-supplementary-traffic-regulations-decree-2008-05-16/p-c4b5c293552bad510c250e43 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-acdcc323c1d8e63d83885564 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-028d9b04174da38322faa5a4 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-44f7e9e233a6a0c33e63aefc (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c3ae8d803aed96d20c5818e (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-7e9fd63c04d80dd7c2e7af45 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-3e6ec4fb0300b26c5ccc4b00 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-012c9649bf4573273f082f6c (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-5566286e9ed06aec86bcb6e1 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-7e457991cce9dea11f8d2e0c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6","kind":"obligation","title":"Flemish decree of 16 May 2008 on supplementary traffic regulations, art. 8, first two sentences, and art. 10, second sentence (Codex Vlaanderen, article versions from 5 April 2009): obstructions to traffic ('verkeersbelemmeringen') are marked by whoever caused them; if that person fails to do so, the authority managing the road takes over that obligation, and the cost of the marking it did is borne by whoever caused the obstruction","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-acdcc323c1d8e63d83885564","versionId":"1108482","versionStart":"2009-04-05","quote":"Verkeersbelemmeringen worden aangeduid door degene die ze heeft doen ontstaan. Ingeval hij hierin tekortschiet neemt de overheid die het beheer over de weg heeft die verplichting op zich."},{"id":"e2","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-44f7e9e233a6a0c33e63aefc","versionId":"1108484","versionStart":"2009-04-05","quote":"De kosten van de aanduiding van de verkeersbelemmering die de overheid die het beheer over de weg heeft, heeft gedaan ingeval degene die de hindernis heeft doen ontstaan dit nalaat, worden evenwel door die laatste gedragen."},{"id":"e3","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-7e9fd63c04d80dd7c2e7af45","versionId":"1108475","versionStart":"2009-04-05","quote":"Dit decreet regelt een gewestaangelegenheid."},{"id":"e4","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-5566286e9ed06aec86bcb6e1","versionId":"1108489","versionStart":"2009-04-05","quote":"De Vlaamse Regering bepaalt de datum waarop dit decreet in werking treedt."}],"actor":{"text":"Whoever has caused an obstruction to traffic on a public road in the Flemish Region.","evidenceIds":["e1","e3"]},"action":{"text":"Marks the obstruction caused.","evidenceIds":["e1"]},"exceptions":[{"text":"If whoever caused the obstruction fails to mark it, the authority managing the road takes over the obligation; the cost of that marking is borne by whoever caused the obstruction.","evidenceIds":["e1","e2"]}],"timing":[{"text":"The decree entered into force on a date set by the Flemish Government (art. 15); the Codex document note gives 5 April 2009, and the Codex article versions start on 5 April 2009.","evidenceIds":["e4"]}],"limitations":["Quoted from the Codex Vlaanderen copy of the Flemish decree of 16 May 2008 on supplementary traffic regulations and the placing and cost of traffic signs (source flemish-supplementary-traffic-regulations-decree-2008-05-16); the version dates are Codex's article-version dates. The Codex document note says the decree entered into force on 5 April 2009 (decree of the Flemish Government of 23 January 2009, art. 7, Gazette 26 March 2009); that implementing decree and the Gazette were not read.","The decree does not define 'verkeersbelemmering' (art. 2 defines only road types and 'plaatsing'); whether a given site installation is an obstruction, a work in progress or both is not settled by the quoted text. How an obstruction must be marked is not in this decree and was not read.","Arts. 7 and 10, first sentence, of the same decree (traffic signs are placed by the authority managing the road; the cost of placing, maintaining and renewing traffic signs is borne by the authority that placed them) are rules for road authorities, not conditions of this duty, and are not claimed here.","The duty to mark works in progress (art. 8, third sentence) is recorded in lk-82141ab7-c789-40fe-95bd-a9bcd96db281.","LR5 improvement 2026-12-23: split from lk-141dd9e1-aef5-4ddb-ae25-59cef321576c, which the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026) found compound; this record holds the obstruction-marking duty with the road-authority fallback and cost recovery.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-141dd9e1-aef5-4ddb-ae25-59cef321576c","evidenceIds":["e1","e2"],"note":"Atomic successor (art. 8, first two sentences, with art. 10, second sentence) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-04-05","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 8, Art. 10, Art. 1, Art. 15, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bade3536-61e5-46c2-adce-1a0866dab9c0

- inputSha256: `a996e0e4ab81b494ec3d7d8eab97dd4c98807c407b03166186b04220215d699a`
- dependencyDigests: `{"lk-5c3eb7bc-d2bb-42f8-ba4f-0ec6f216e7a9": "eb2ec077a3e3a863b9e53f8e0d30d9627255fc563201d93f387a502f4dc9294f"}`
- passages: flemish-soil-decree-2006/p-13e51997d1c93dcd4f24d7c6 (cited), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (cited), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-947cea77898d49958aee24c6 (context), flemish-soil-decree-2006/p-79fe547ed71c75817acf51e2 (cited), flemish-soil-decree-2006/p-60d959765e9fd812090cc1a8 (context), flemish-soil-decree-2006/p-f5d0c1bcb437888ef9852571 (context), flemish-soil-decree-2006/p-e354834b6aef262b42c395a0 (cited), flemish-soil-decree-2006/p-4b3e197738f65128461ebd22 (context), flemish-soil-decree-2006/p-ee692fe745af6021a41f48ef (cited), flemish-soil-decree-2006/p-77e160a1c0cd4549bcb8e9b6 (context), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-aeb9447882a808f53b660a05 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bade3536-61e5-46c2-adce-1a0866dab9c0","kind":"deadline","title":"Soil Decree art. 122, § 6 (version from 17 July 2017), with arts. 153, 154, § 1, and 155, § 1 (current versions; future versions with unknown commencement show § 6 and arts. 153 to 155 only as dots): any interested party may lodge a non-suspensive appeal with the Flemish Government against OVAM's decisions under art. 122, §§ 4 and 5 (closure of a risk installation), by registered letter or delivery against receipt within thirty days after notification and with a copy of the decision, on pain of inadmissibility; for a decision on exemption from the remediation duty the appeal is a full appeal, except for parts in which OVAM ruled as soil remediation expert","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-fee08f0fb91634344777a0e5","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-79fe547ed71c75817acf51e2","versionId":"1124492","versionStart":"2009-02-14","versionEnd":"2999-12-31","quote":"Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :"},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-13e51997d1c93dcd4f24d7c6","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan die voorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht."}],"actor":{"text":"Any interested party (alle belanghebbenden), for example the operator of the closed risk installation who received OVAM's summons or OVAM's decision on its reasoned position for exemption.","evidenceIds":["e1","e2"]},"action":{"text":"May lodge an appeal with the Flemish Government against OVAM's decisions under art. 122, § 4 (summons to carry out a descriptive soil investigation or to proceed to remediation) and § 5 (exemption from the remediation duty), in accordance with arts. 153 to 155.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The appeal is lodged by registered letter or delivered against a receipt, with a copy of the contested decision, each on pain of inadmissibility; other documents the Flemish Government prescribes must also be attached on pain of inadmissibility (art. 154, § 1, version from 20 August 2026); whether such implementing rules exist was not read and is unknown.","evidenceIds":["e3","e4"]},{"text":"The appeal is non-suspensive (art. 153): lodging it does not by itself suspend OVAM's decision.","evidenceIds":["e2"]},{"text":"Scope of review (art. 155, § 1, version from 20 August 2026): for a decision on exemption from the remediation duty, such as a decision under art. 122, § 5, the appeal is a full appeal, except for the parts in which OVAM ruled as soil remediation expert; in other cases the Flemish Government only reviews whether the decision or the relevant part is manifestly unreasonable. Whether a summons under § 4 counts as a designation of the person liable for remediation (full appeal) or as another case (marginal review) is not stated and stays unknown.","evidenceIds":["e5","e6","e9"]}],"exceptions":[{"text":"Art. 153 does not apply to cases for which the appeal procedure of arts. 146 to 152 is laid down.","evidenceIds":["e2"]}],"timing":[{"text":"Thirty days after notification of OVAM's decision, on pain of inadmissibility (art. 154, § 1, version from 20 August 2026).","evidenceIds":["e3"]},{"text":"Start and end of the term follow art. 4, § 1, of the Soil Decree (version from 1 April 2019), unless a provision says otherwise: the start day depends on the mode of notification (registered letter with acknowledgment of receipt, registered or ordinary letter, or delivery against receipt); the term expires at midnight of its last day and, if that day is a Saturday, Sunday or legal holiday, on the next working day.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"30 days.","evidenceIds":["e3"]}],"limitations":["Scope: art. 122 sits in Title III (soil remediation), chapter X (closure of a risk installation) of the Soil Decree; arts. 153 to 155 form Title III, chapter XV (administrative appeal), section II (other appeals). The decree's definitions (art. 2) define risk land and risk installations; no scope exclusion for these articles beyond the art. 153 carve-out for arts. 146 to 152 was found; that does not prove none exists.","Versions: art. 122 read in version 1319827 (from 17 July 2017), art. 153 in version 1124492 (from 14 February 2009), arts. 154 and 155 in versions 1548629 and 1548630 (from 20 August 2026) and art. 4 in version 1329939 (from 1 April 2019); the publisher end 31 December 2999 only marks open-ended replacement by a future version. Earlier versions of arts. 154 and 155 are not archived: for a decision notified before 20 August 2026 the applicable form, term and scope of review are unverified. The Flemish government decree of 16 October 2026 does not amend these articles.","Future versions (Codex ToekomstigeArtikelVersies, placeholder start 3000-01-01, commencement to be set by the Flemish Government): in art. 122 (version 1429130) § 6 reads only '....' while § 5 is unchanged, and arts. 153 to 155 (versions 1429133 to 1429135) read only '...'. Their commencement is unknown; they are not in force and not stated as law here. Reading the dots as a repeal is an inference because the amending act was not read; what appeal route, if any, would replace this one is unknown.","Art. 154, § 2, and art. 155, §§ 2 and 3 (admissibility notice within fourteen days, decision within ninety days, further rules) are not recorded here. Art. 4, § 2 (digital notifications and procedures under rules of the Flemish Government) was not checked for a digital appeal route; unknown.","OVAM's 60-day decision period on the operator's reasoned position is held in lk-5c3eb7bc-d2bb-42f8-ba4f-0ec6f216e7a9; the operator's 90-day reasoned-position deadline in lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7.","LR5 improvement 2026-12-16: split from lk-b967ae3e-b186-4b95-bbeb-a183b159b1e3 on blind Opus final review run-lr5-opus-w17-g3-fb (MAJOR, atomicity; package lp-cd18a7f757d81ef196a92cb1) and the matching MINOR of -fa. This record holds only the appeal of art. 122, § 6, with the procedure of arts. 153 to 155 in their current versions; quotations re-checked against the archived Codex texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b967ae3e-b186-4b95-bbeb-a183b159b1e3","evidenceIds":["e1"],"note":"Atomic successor: appeal of all interested parties under Soil Decree art. 122, § 6, with arts. 153 to 155."},{"type":"DEPENDS_ON","target":"lk-5c3eb7bc-d2bb-42f8-ba4f-0ec6f216e7a9","evidenceIds":["e1"],"note":"The appeal lies against OVAM's decisions under art. 122, § 5, including the decision on the operator's reasoned position held in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 154, Art. 155, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd

- inputSha256: `42605c3342c424035cbf84a7bd7e9777c5c6488a9223043f760367c5caaf0d55`
- dependencyDigests: `{"lk-6475a303-f2db-416e-9f2a-b31601655d25": "6711936888061bc1975fd597279acedf9305f66a17a65188e62e7d6892d93250"}`
- passages: flemish-soil-decree-2006/p-292473e84b99ea6b00d6bbdc (context), flemish-soil-decree-2006/p-d6126be75542f236d9435a1b (cited), flemish-soil-decree-2006/p-8e87edcaca29d0bd705325a2 (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd","kind":"exception","title":"OVAM may exempt the transfer of risk land forming part of a site from the preliminary soil investigation duty of Soil Decree arts. 29, 30 and 102 § 1 (art. 145, second paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-d6126be75542f236d9435a1b","versionId":"1248672","versionStart":"2015-01-01","quote":"Voor de overdracht van de risicogronden die van de site deel uitmaken, kan de OVAM vrijstelling verlenen van de onderzoeksplicht, vermeld in artikel 29, 30 en 102, § 1."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"15° site : verzameling van verontreinigde gronden of potentieel verontreinigde gronden, vastgesteld krachtens dit decreet;"}],"actor":{"text":"OVAM (discretionary power); benefits the transferor of risk land that forms part of a site established under the Soil Decree.","evidenceIds":["e1","e3"]},"action":{"text":"May grant an exemption from the duty to carry out a preliminary soil investigation (orienterend bodemonderzoek) set out in arts. 29, 30 and 102 § 1 for the transfer of risk land forming part of the site.","evidenceIds":["e1"]},"conditions":[{"text":"The land is risk land (land on which a risk installation is or was established, art. 2, 13°) and forms part of a site established under the decree (art. 2, 15°).","evidenceIds":["e1","e2","e3"]}],"limitations":["Split in LR5 from lk-a6a7c726-645c-43cf-9634-cce1de659fbb; passages: p-d6126be75542f236d9435a1b, p-91b257234afbfd0f06fd8b1a.","Text read in the archived Codex Vlaanderen consolidation of the Flemish Soil Decree of 27 October 2006 (flemish-soil-decree-2006): art. 145, version 1248672, publisher start 2015-01-01 and no end date, sits in Title III, Chapter XIV (Sites), Section IV 'Site versus grond', which the Codex heading says was replaced by the decree of 28 March 2014, art. 82, in force 1 January 2015. The archive holds no later or future version of art. 145; art. 2 is read in version 1505113 (from 2024-06-22). Force on 16 December 2026 was not verified against the Belgian Official Gazette.","The exemption is discretionary ('kan'), not automatic; without an OVAM decision the investigation duty of arts. 29, 30 and 102 § 1 applies. The archived text sets no criteria, form or procedure for the exemption decision; these stay unknown. The other transfer obligations of arts. 103 to 115 are not named in art. 145 and are not covered by this record.","Relevance to Flie: indirect; a construction company is concerned only where it transfers risk land within an established site.","LR5 improvement 2026-12-16: split from the compound record lk-a6a7c726-645c-43cf-9634-cce1de659fbb, which two blind Opus initial reviews (run-lr5-opus-w17-8aab-a and -b, package lp-8aabdf49b53481d5791803dd) found joined the non-suspension rule of art. 145, first paragraph, and the OVAM exemption power of its second paragraph, whose wording the original did not quote; this record states the OVAM exemption power of the second paragraph, now quoted. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a6a7c726-645c-43cf-9634-cce1de659fbb","evidenceIds":["e1"],"note":"Atomic successor: art. 145, second paragraph (OVAM exemption from the investigation duty for site risk land)."},{"type":"EXCEPTION_TO","target":"lk-6475a303-f2db-416e-9f2a-b31601655d25","evidenceIds":["e1"],"note":"Art. 145, second paragraph, lets OVAM exempt transfers of site risk land from the art. 102 § 1 investigation duty stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717

- inputSha256: `d2e9a285de4a52df63e2c951fc354a0ce710c12f4c3e863c1cd5793a22dbdcd8`
- dependencyDigests: `{"lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3": "3f27bd3a26acb2be57867e123fbe044c8dcc466250083610a7ef0cc8b16d9704"}`
- passages: flemish-soil-decree-2006/p-1f807c3873f43dc7b465a623 (context), flemish-soil-decree-2006/p-3f70e56047fefa3b9914aa1d (cited), flemish-soil-decree-2006/p-12851653f73f807507d24bea (context), flemish-soil-decree-2006/p-4861674f5752aac13d119f17 (cited), flemish-soil-decree-2006/p-a2be85c2c69ac81a0705d1c5 (context), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (cited), flemish-soil-decree-2006/p-78dea8af94d7194f806eee93 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717","kind":"exception","title":"Soil Decree art. 12, § 1, first and second paragraphs (current version from 1 January 2015; the future version, commencement unknown, keeps this wording): the operator is not obliged to carry out the descriptive soil investigation or soil remediation of new soil contamination if OVAM, on the basis of the land's file or the operator's reasoned position, finds that the operator cumulatively did not cause the contamination itself and that it arose before the operator became operator on the land; where this holds for part of the contamination, the operator is exempted for that part","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 1. De exploitant is niet verplicht om het beschrijvende bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief voldoet aan de voorwaarden, vermeld in het eerste lid, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-4861674f5752aac13d119f17","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 11, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"bij gebrek aan een exploitant, of als de exploitant werd vrijgesteld van de verplichting op grond van artikel 12, § 1 : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam."}],"actor":{"text":"The operator (exploitant) referred to in art. 11, first paragraph, 1°.","evidenceIds":["e1"]},"action":{"text":"Is not obliged to carry out the descriptive soil investigation or the soil remediation (exempted from the remediation duty).","evidenceIds":["e1"]},"conditions":[{"text":"OVAM so finds on the basis of the land's file (dossier van de grond) or the operator's reasoned position (gemotiveerd standpunt).","evidenceIds":["e1"]},{"text":"Both conditions are met cumulatively: (1°) the operator did not cause the soil contamination itself, and (2°) the contamination arose before the moment the operator became operator on the land.","evidenceIds":["e1"]},{"text":"Where OVAM finds the conditions met for part of the contamination only, the operator is exempted for that part.","evidenceIds":["e2"]}],"exceptions":[{"text":"Art. 12, § 3: the operator is nevertheless obliged if OVAM shows that a legal predecessor (rechtsvoorganger) caused the contamination or that it arose while a legal predecessor had the land in operation, use or ownership (separate record).","evidenceIds":["e3"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1248586) is dated from 1 January 2015 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429110) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the text of art. 12, § 1 in the future version (version 1429110, passage p-f1af77cb8f3329521a605975, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1248586) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).","When the operator is exempted, the duty passes to the user and then the owner under art. 11, first paragraph, 2° and 3°.","Procedure (not part of this record): the reasoned position must reach OVAM within 90 days after receipt of OVAM's letter pointing out the duty, on pain of inadmissibility (VLAREBO art. 51, lk-cb31ffc5-6c15-4aed-9752-5e14fdc95920, unreviewed); art. 12, § 5 lets the Flemish Government set the handling, transferability and lapse of the exemption, which VLAREBO implements in part (not re-read here). Art. 16, § 3 limits certain ownership- or custody-based liability of a person meeting the art. 12, § 1 or § 2 conditions; not recorded here.","Negative scenario: an operator whose own activity on the land caused the contamination, or who was already operator when it arose, does not meet the cumulative conditions and remains obliged.","Exceptions checked in arts. 11, 12 (§§ 3-5), 16, 105 and 110: only § 3 derogates from the exemption itself.","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","Construction relevance and its limit: a construction or field-service company is concerned most clearly where it operates a permit- or notification-bound installation or activity on its own yard or depot, holds a lease or other real or personal right on land, or owns land. Whether a contractor that only carries out works on a client's land is a 'gebruiker' (art. 2, 17°) is not settled by the archived text and is treated as unknown.","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3","evidenceIds":["e1","e4"],"note":"Art. 11, 2° names exemption 'op grond van artikel 12, § 1' of the operator that lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3 records as primarily liable."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-01","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 11, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432

- inputSha256: `fb8c3334804af2959ca29033e4090952144526cad0d487525ae60ff63339153c`
- dependencyDigests: `{"lk-33fd2903-a44e-4262-b76d-eb5a764e732c": "7dcf63658a0334b33dc7dee0dc541b74129a8683dfbc64e0074290db5e812c13"}`
- passages: flemish-soil-decree-2006/p-538201fd0ff013232e300e21 (cited), flemish-soil-decree-2006/p-00f315c45b74f019ecac6e33 (cited), flemish-soil-decree-2006/p-935bc585d513ad41f4d0e95d (context), flemish-soil-decree-2006/p-c548b93771d98526c76d439c (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-soil-decree-2006/p-638906df8d1b006ada7e623b (context), flemish-soil-decree-2006/p-cd3d670d7d2b5fc04d11d1c0 (cited), flemish-soil-decree-2006/p-e39af1f37324af9f3400134b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432","kind":"obligation","title":"Soil Decree art. 16, § 2 (version from 23 February 2017): if the emission that brought about the soil contamination came from an installation or activity subject to a permit or notification under title V DABM, its operator is liable for the costs and damage of § 1, instead of the person who caused the contamination","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-00f315c45b74f019ecac6e33","versionId":"1256766","versionStart":"2017-02-23","quote":"§ 2. Als de emissie waardoor de bodemverontreiniging tot stand is gebracht afkomstig is van een inrichting of activiteit die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, is de exploitant van de inrichting of activiteit, vermeld in titel V, echter aansprakelijk."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-538201fd0ff013232e300e21","versionId":"1256766","versionStart":"2017-02-23","quote":"§ 1. Wie bodemverontreiniging heeft veroorzaakt, is aansprakelijk voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;"},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;"},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-cd3d670d7d2b5fc04d11d1c0","versionId":"1248591","versionStart":"2015-01-01","quote":"wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995."}],"actor":{"text":"The operator (exploitant) of the installation or activity from which the emission came.","evidenceIds":["e1","e4"]},"action":{"text":"Is liable for the costs made in accordance with the decree for the descriptive soil investigation, the soil remediation and the other measures referred to in chapter VI, and for the damage caused by those activities or measures.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The emission that brought about the soil contamination came from that installation or activity. An emission is any introduction by people of polluting factors into the air, the soil or the water.","evidenceIds":["e1","e3"]},{"text":"The installation or activity is subject to a permit or notification under title V of the decree of 5 April 1995 (DABM). In that title the operator is the natural or legal person that operates a classified installation or for whose account it is operated.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"Historical soil contamination: liability follows the rules that applied before 29 October 1995 (art. 25, § 1; held in lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa).","evidenceIds":["e5"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 16 is quoted in Codex version 1256766 (from 23 February 2017), without an end date and without an archived future version; earlier versions are not archived. The DABM definition is quoted in the archived text from 3 November 2026. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Cost liability is not the same as the duty to remediate: arts. 11 and 12 name the operator, user or owner of the land where the contamination arose. Art. 13 lets the person who had to remediate recover the costs from the person liable under art. 16, and art. 82 does the same for costs of measures after an incident (schadegeval). These recourse rules are not recorded here.","The text of § 2 does not itself name the object of the liability; it is read as the costs and damage named in § 1, because § 2 departs from § 1 with 'echter'. It names no fault or causation condition for the operator. Whether a defence such as force majeure or an act of a third party applies is not stated in the articles read and is unknown.","Whether a contractor working on a client's land is itself the operator of a classified installation or activity there depends on the classification list and the facts and is unknown here. If the client is the operator, § 2 points to the client; whether the contractor who actually caused the emission then remains liable under other law was not determined (art. 18 keeps other rights intact).","Joint and several liability of several liable persons (art. 17) and the cap for a mere owner or keeper (lk-24e72833-1ef7-458a-961e-2fd2b04a6753) are separate rules. For mixed contamination, art. 27 decides whether the regime for new or historical contamination applies.","LR5 improvement 2026-12-23: split from the compound record lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360, which an Opus initial review (claude-20261223-rv3c) found joined two liability rules with a different liable person and trigger; this record states § 2, the liability of the operator. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360","evidenceIds":["e1"],"note":"Atomic successor of the compound record on art. 16, §§ 1 and 2: liability of the operator."},{"type":"EXCEPTION_TO","target":"lk-33fd2903-a44e-4262-b76d-eb5a764e732c","evidenceIds":["e1"],"note":"§ 2 departs from § 1 ('echter'): the operator, not the person who caused the contamination, is liable."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.1.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f

- inputSha256: `2d504f15f2bd94d944912b4d5cdc542e2dee33f969856611ee820a64432cd08e`
- dependencyDigests: `{"lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1": "f230355d4b575ef6926b1dda7b0315fd97fa277907fe54f5f8dc27feddf41e28"}`
- passages: flemish-soil-decree-2006/p-57b7c3e74700a3ce3dc6c76c (context), flemish-soil-decree-2006/p-9ac023e6425904203235d8f3 (cited), flemish-soil-decree-2006/p-69ce5045289f876e7699f356 (cited), flemish-soil-decree-2006/p-f80d129330c5a1eba447b446 (context), flemish-soil-decree-2006/p-3e1e67f8a595e9e6ed4652cf (context), flemish-soil-decree-2006/p-f94e5b10442cf446831f0690 (cited), flemish-soil-decree-2006/p-c755b3cabfb0f7fb15bca131 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f","kind":"reference","title":"Soil Decree art. 47ter, § 2, first to third sentences (version from 1 December 2025): where the soil remediation project includes activities that require a project-MER (art. 47ter, § 1), the person undertaking soil remediation may, before notifying the project, ask OVAM for advice on the data the project must contain; OVAM consults that person and the bodies designated by the Flemish Government before advising and may still ask for more information afterwards","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-9ac023e6425904203235d8f3","versionId":"1514081","versionStart":"2025-12-01","quote":"§ 1. Als het bodemsaneringsproject activiteiten omvat waarvoor met toepassing van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of op basis van de beslissing van de OVAM, vermeld in artikel 47bis, § 3, een project-MER moet worden opgesteld"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-69ce5045289f876e7699f356","versionId":"1514081","versionStart":"2025-12-01","quote":"§ 2. In het geval, vermeld in paragraaf 1, kan de persoon die tot bodemsanering overgaat voor hij het bodemsaneringsproject betekent, de OVAM verzoeken een advies uit te brengen over de inhoud van de gegevens die het bodemsaneringsproject als gevolg daarvan moet bevatten. De OVAM raadpleegt in dat verband de persoon die tot bodemsanering overgaat en de instanties die de Vlaamse Regering heeft aangewezen voor ze haar advies uitbrengt. Het feit dat de OVAM een advies heeft uitgebracht belet niet dat ze vervolgens om meer informatie kan verzoeken."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-f94e5b10442cf446831f0690","versionId":"1535204","versionStart":"2025-12-01","quote":"§ 3. Op basis van de project-m.e.r.-screening neemt de OVAM een beslissing of een project-MER moet worden opgesteld. De OVAM neemt die beslissing op het ogenblik van en als onderdeel van de beslissing van de ontvankelijkheid en volledigheid van het bodemsaneringsproject."}],"actor":{"text":"Person undertaking soil remediation (de persoon die tot bodemsanering overgaat), who may make the request; OVAM, which consults before advising.","evidenceIds":["e2"]},"action":{"text":"May, before notifying (betekenen) the soil remediation project, ask OVAM to give advice on the content of the data the project must contain because of the project-MER requirement. Before giving its advice OVAM consults the person undertaking soil remediation and the bodies designated by the Flemish Government; having given advice does not prevent OVAM from later asking for more information. The request is optional ('kan').","evidenceIds":["e2"]},"conditions":[{"text":"Only in the case of art. 47ter, § 1: the soil remediation project includes activities for which a project-MER must be drawn up under the DABM decree of 5 April 1995 or on the basis of OVAM's decision under art. 47bis, § 3 (taken on the project-m.e.r. screening, at the time of and as part of the decision on the admissibility and completeness of the soil remediation project).","evidenceIds":["e1","e3"]}],"limitations":["Versions read: Soil Decree art. 47ter (Codex version 1514081, from 1 December 2025, no end date and no future version archived) and art. 47bis, § 3 (version 1535204, from 1 December 2025); the publisher dates are not a verified effective period.","Art. 47ter, § 2 sets no deadline for the request or for OVAM's advice; which bodies the Flemish Government designated, and any procedural rules for the advice, are in implementing rules not read here and stay unknown.","Where art. 47ter, § 1 applies, the Soil Decree's own provisions apply instead of DABM arts. 4.4.3, 4.4.5, § 2, 4.4.7, 4.4.9 and 4.5.1; the separate rule that the project must in any case contain the DABM art. 4.4.5, § 2 data is stated in lk-5c36ca44-d80c-413f-8f4a-8fd254859768. OVAM's screening decision is stated in lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1.","Art. 82septies, § 2 applies arts. 47bis and 47ter correspondingly to the heating-oil-tank-related soil investigation of the Fund; that application is not covered here.","LR5 improvement 2026-12-16: split from the compound record lk-0b160003-b110-4e16-8016-000000004dbe, which blind Opus initial reviews (run-lr5-opus-w17-c435-a and -b, package lp-c4356445764699edc1af3324) and GPT-6.2 review chatgpt-p1-016-20261213-1923 found joined an optional advice procedure with a mandatory content rule and omitted the art. 47ter, § 1 trigger; this successor states the optional advice procedure with its § 1 condition. Quotations re-checked against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a project, site or person is covered, nor that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-b110-4e16-8016-000000004dbe","evidenceIds":["e2"],"note":"Atomic successor: the optional pre-notification advice request to OVAM (art. 47ter, § 2, first to third sentences)."},{"type":"DEPENDS_ON","target":"lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1","evidenceIds":["e1","e3"],"note":"Art. 47ter, § 1 makes the rule depend on a project-MER being required under the DABM or by OVAM's screening decision under art. 47bis, § 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 47ter, Art. 47bis, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-da6c82f9-9a21-4419-bb85-14a427d6982b

- inputSha256: `e05ab63119d5d18fdbf1d9953363b7c0155644a40bdbc38088eed11241fed390`
- dependencyDigests: `{"lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717": "d2e9a285de4a52df63e2c951fc354a0ce710c12f4c3e863c1cd5793a22dbdcd8"}`
- passages: flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (cited), flemish-soil-decree-2006/p-78dea8af94d7194f806eee93 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (context), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (cited), flemish-soil-decree-2006/p-e287476522d8097d5552494e (context), flemish-soil-decree-2006/p-1f807c3873f43dc7b465a623 (context), flemish-soil-decree-2006/p-3f70e56047fefa3b9914aa1d (cited), flemish-soil-decree-2006/p-12851653f73f807507d24bea (context), flemish-soil-decree-2006/p-d6859018a23a37f58f2e6b49 (context), flemish-soil-decree-2006/p-274a0d517be488b80925f489 (cited), flemish-soil-decree-2006/p-a7dfa620d8ce06db27a9f853 (cited), flemish-soil-decree-2006/p-b90ecb9ce532f1fb744acb67 (context), flemish-soil-decree-2006/p-c131c6ea2ae4af0d11c30f14 (cited), flemish-soil-decree-2006/p-78c424dada467c41a117b496 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da6c82f9-9a21-4419-bb85-14a427d6982b","kind":"obligation","title":"Soil Decree art. 11, first paragraph, 2° (current version from 1 April 2018; the future version, commencement unknown, keeps this wording): where there is no operator, or the operator was exempted under art. 12, § 1, the duty to carry out the descriptive soil investigation and soil remediation of new soil contamination rests on the user (gebruiker) of the land where the contamination arose; where the operator is exempted for part of the contamination, the user's duty covers that part","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"De verplichting om in de gevallen, vermeld in artikel 9, met betrekking tot de verontreinigde gronden een beschrijvend bodemonderzoek en bodemsanering uit te voeren, rust op de volgende personen :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"2° bij gebrek aan een exploitant, of als de exploitant werd vrijgesteld van de verplichting op grond van artikel 12, § 1 : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"17° gebruiker :\na) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;\nb) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-274a0d517be488b80925f489","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 2. Als er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, wordt onverwijld een beschrijvend bodemonderzoek uitgevoerd."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-a7dfa620d8ce06db27a9f853","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 3. Als het beschrijvend bodemonderzoek aantoont dat de bodemsaneringsnormen overschreden zijn, wordt onverwijld overgegaan tot bodemsanering."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-c131c6ea2ae4af0d11c30f14","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 5. De bepalingen van § 2 en § 4 zijn niet van toepassing op schadegevallen die conform de bepalingen van artikel 74 tot en met 82 worden behandeld."}],"actor":{"text":"The user (gebruiker) of the land where the soil contamination arose: a natural or legal person holding a real or personal right on the land, other than the owner, or an association of co-owners under forced co-ownership (art. 2, 17°).","evidenceIds":["e2","e3"]},"action":{"text":"Bears the duty to carry out the descriptive soil investigation and soil remediation of the contaminated land in the cases of art. 9.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only where there is no operator (exploitant under 1°) or the operator was exempted from the duty under art. 12, § 1.","evidenceIds":["e2"]},{"text":"Where the operator is exempted for part of the contamination, the user's duty rests on that part.","evidenceIds":["e2"]},{"text":"Only in the cases of art. 9 (clear indications that remediation standards are or threaten to be exceeded; remediation where the investigation shows they are exceeded).","evidenceIds":["e1","e5","e6"]}],"exceptions":[{"text":"The user is itself exempt where OVAM finds that the conditions of art. 12, § 1 are met cumulatively for the user (not caused by it; arose before it became user), applied mutatis mutandis (separate record), subject to art. 12, § 3.","evidenceIds":["e4"]},{"text":"Art. 9, §§ 2 and 4 do not apply to damage cases handled under arts. 74 to 82.","evidenceIds":["e7"]}],"timing":[{"text":"Art. 9 requires the investigation and remediation without delay ('onverwijld').","evidenceIds":["e5","e6"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1329942) is dated from 1 April 2018 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429109) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the text of art. 11, first paragraph, 2° in the future version (version 1429109, passage p-b922d947a552bccd23824377, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1329942) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","Construction relevance and its limit: a construction or field-service company is concerned most clearly where it operates a permit- or notification-bound installation or activity on its own yard or depot, holds a lease or other real or personal right on land, or owns land. Whether a contractor that only carries out works on a client's land is a 'gebruiker' (art. 2, 17°) is not settled by the archived text and is treated as unknown.","Negative scenario: where an operator of a permit- or notification-bound installation is established on the land and has not been exempted under art. 12, § 1, the duty rests on that operator (1°) and not on the user; a tenant of a yard where such an operator is present is then not the person under 2°.","Exceptions checked in arts. 9, 12, 13-18, 27, 105, 110 and 132 of the archived text; the transfer exemptions of arts. 105 and 110 were not recorded here.","Not covered here: the separate cost liability of whoever caused the contamination (art. 16; for historical contamination art. 25), the remediation duty's financing rules (arts. 13-15) and the separate investigation duties on the transfer of land (arts. 101 ff., with exemptions in arts. 105 and 110).","LR5 improvement 2026-12-11: added a DEPENDS_ON edge to the operator exemption (lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717), which 2° names as one of its two triggers. No edge to the operator duty (lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3): 2° turns on the absence of an operator, a fact, not on that record's content.","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717","evidenceIds":["e2"],"note":"Art. 11, 2° shifts the duty to the user 'als de exploitant werd vrijgesteld van de verplichting op grond van artikel 12, § 1', the operator exemption recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-23","evidenceIds":["e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 9, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dc2eae13-080c-4203-b654-dd5ad382d744

- inputSha256: `50ca10b5fe38c58c5553af1c12dfb56d092e85c407eeab9255a6a6dca3785912`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (cited), flemish-soil-decree-2006/p-78dea8af94d7194f806eee93 (context), flemish-soil-decree-2006/p-d6859018a23a37f58f2e6b49 (context), flemish-soil-decree-2006/p-274a0d517be488b80925f489 (cited), flemish-soil-decree-2006/p-a7dfa620d8ce06db27a9f853 (cited), flemish-soil-decree-2006/p-b90ecb9ce532f1fb744acb67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc2eae13-080c-4203-b654-dd5ad382d744","kind":"deadline","title":"Soil Decree art. 11, second paragraph (current version from 1 April 2018, first sentence; the future version, commencement unknown, keeps it): if the independent remediation duty of art. 9 is not carried out without delay, OVAM may point the person liable to remediate (art. 11, first paragraph) to that duty and set the term within which the descriptive soil investigation or the soil remediation is carried out","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"Als de zelfstandige saneringsplicht, vermeld in artikel 9, niet onverwijld wordt uitgevoerd, kan de OVAM de saneringsplichtige, vermeld in het eerste lid, wijzen op zijn zelfstandige saneringsplicht en hierbij de termijn bepalen waarbinnen het beschrijvend bodemonderzoek of de bodemsanering wordt uitgevoerd."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-274a0d517be488b80925f489","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 2. Als er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, wordt onverwijld een beschrijvend bodemonderzoek uitgevoerd."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-a7dfa620d8ce06db27a9f853","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 3. Als het beschrijvend bodemonderzoek aantoont dat de bodemsaneringsnormen overschreden zijn, wordt onverwijld overgegaan tot bodemsanering."}],"actor":{"text":"OVAM (Openbare Vlaamse Afvalstoffenmaatschappij), with regard to the person liable to remediate (saneringsplichtige) under art. 11, first paragraph.","evidenceIds":["e1"]},"action":{"text":"May point that person to its independent remediation duty and set the term within which the descriptive soil investigation or soil remediation is carried out.","evidenceIds":["e1"]},"conditions":[{"text":"Only where the independent remediation duty referred to in art. 9 is not carried out without delay ('niet onverwijld').","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"The term is the one OVAM sets in its decision; the decree sets no number of days.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1329942) is dated from 1 April 2018 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429109) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the first sentence of the second paragraph is identical in the current (1329942) and future (1429109) versions; the current version adds a second sentence on an appeal to the Flemish Government against this OVAM decision under arts. 153-155, which the future version no longer contains (recorded separately).","Related: VLAREBO art. 51 sets 90 days after receipt of OVAM's letter pointing out the duty for the reasoned position seeking exemption under art. 12 (lk-cb31ffc5-6c15-4aed-9752-5e14fdc95920, unreviewed).","Negative scenario: where OVAM sends no such letter, no OVAM-set term exists; the duty under art. 9 nevertheless remains to act without delay.","Exceptions checked in arts. 9, 11 and 12: none found that limit OVAM's power to set the term; whether the person is liable at all depends on art. 11 and the exemptions of art. 12.","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-23","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 9, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e70f8c51-92f3-4755-88a1-2699ab3b27af

- inputSha256: `83642722c4f5ad5baaa609a97bed1b6ebdbf3ef542fe4595f4a2bd0a3f6ac55e`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-12efa0a57e1be1d0aa94dcab (context), flemish-soil-decree-2006/p-a4e58a1ec9e4c885bd802b7e (cited), flemish-soil-decree-2006/p-83d5f8b683a96fb93e7be36d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e70f8c51-92f3-4755-88a1-2699ab3b27af","kind":"obligation","title":"OVAM remediation corrective proposal or new project","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-a4e58a1ec9e4c885bd802b7e","versionId":"1083043","versionStart":"2008-06-01","quote":"Als de OVAM tijdens de uitvoering van de bodemsaneringswerken op basis van eigen bevindingen of op basis van een verslag van de bodemsaneringsdeskundige onder wiens leiding de bodemsaneringswerken worden uitgevoerd, van oordeel is dat de maatregelen ter behandeling van de bodemverontreiniging, vermeld in het conformverklaard bodemsaneringsproject of het conformverklaard beperkt bodemsaneringsproject, niet of in onvoldoende mate leiden tot de resultaten vastgelegd in het conformiteitsattest, kan ze de verplichting opleggen om binnen een welbepaalde termijn een voorstel tot kleine of grote wijziging of aanvulling van het conformverklaard bodemsaneringsproject of conformverklaard beperkt bodemsaneringsproject op te stellen en bij de OVAM in te dienen."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-a4e58a1ec9e4c885bd802b7e","versionId":"1083043","versionStart":"2008-06-01","quote":"In voorkomend geval kan de OVAM de verplichting opleggen om binnen een welbepaalde termijn een nieuw bodemsaneringsproject of nieuw beperkt bodemsaneringsproject op te stellen en aan de OVAM te bezorgen."}],"actor":{"text":"OVAM and remediation project responsible party","evidenceIds":["e1","e2"]},"action":{"text":"OVAM may impose deadline for changes or supplementation where remediation measures do not adequately achieve certificate results, or require new project where appropriate.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 64. (Codex version 1083043; publisher start 2008-06-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 64, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2ccf404-3331-4d71-bf3f-8a85a503de04

- inputSha256: `121e97a82e26ba34b2d15f8d13afe127dc360006dc2672533228e87933939cf3`
- dependencyDigests: `{"lk-638cdfd5-38c0-48f0-b926-6177de8d51e8": "923cea5fc84181b9ded402c27a76cfa2332a1357aa0496df780d500d7af1f94a"}`
- passages: flemish-soil-decree-2006/p-3f70e56047fefa3b9914aa1d (context), flemish-soil-decree-2006/p-12851653f73f807507d24bea (cited), flemish-soil-decree-2006/p-4861674f5752aac13d119f17 (cited), flemish-soil-decree-2006/p-a2be85c2c69ac81a0705d1c5 (context), flemish-vlarebo-2007/p-db81d485ae02e4900589b970 (context), flemish-vlarebo-2007/p-a8969f1c5ffec58f557c8391 (cited), flemish-vlarebo-2007/p-402347c1d482ed3b0251cdc7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2ccf404-3331-4d71-bf3f-8a85a503de04","kind":"exception","title":"Soil Decree art. 12, § 2 (current version from 1 January 2015; the future version, commencement unknown, keeps this wording): the owner is not obliged to carry out the descriptive soil investigation or soil remediation of new soil contamination if OVAM, on the basis of the land's file or the owner's reasoned position, finds that the owner cumulatively did not cause the contamination, that it arose before the owner became owner, and that the owner did not know and ought not to have known of it on becoming owner; partial exemption for part of the contamination","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-12851653f73f807507d24bea","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;\n3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-12851653f73f807507d24bea","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de eigenaar voor een deel van de bodemverontreiniging cumulatief voldoet aan de voorwaarden, vermeld in het eerste lid, wordt de eigenaar voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-12851653f73f807507d24bea","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"4° ..."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-4861674f5752aac13d119f17","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 11, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-a8969f1c5ffec58f557c8391","versionId":"1356479","versionStart":"2019-04-01","quote":"Bij de beoordeling van het feit of de eigenaar al dan niet op de hoogte was of op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving, vermeld in artikel 12, § 2, 3°, en artikel 23, § 2, 3°, van het Bodemdecreet, wordt in het bijzonder rekening gehouden met de volgende elementen :"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-a8969f1c5ffec58f557c8391","versionId":"1356479","versionStart":"2019-04-01","quote":"3° de hoedanigheid van de eigenaar;\n4° de ervaring of beroepskennis van de eigenaar;"}],"actor":{"text":"The owner (eigenaar) referred to in art. 11, first paragraph, 3°.","evidenceIds":["e1"]},"action":{"text":"Is not obliged to carry out the descriptive soil investigation or the soil remediation when OVAM so finds.","evidenceIds":["e1"]},"conditions":[{"text":"OVAM so finds on the basis of the land's file or the owner's reasoned position.","evidenceIds":["e1"]},{"text":"All three conditions are met cumulatively: (1°) the owner did not cause the contamination itself; (2°) it arose before the owner became owner of the land; (3°) the owner did not know and ought not to have known of the contamination when becoming owner. Point 4° is shown as '...' (no text).","evidenceIds":["e1","e3"]},{"text":"Where the conditions are met for part of the contamination, the owner is exempted for that part.","evidenceIds":["e2"]},{"text":"In assessing condition 3°, VLAREBO art. 50 (version from 1 April 2019) lists elements to take into account in particular, among them the owner's capacity and the owner's experience or professional knowledge.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Art. 12, § 3: the owner is nevertheless obliged if OVAM shows that a legal predecessor caused the contamination or that it arose while a legal predecessor had the land in operation, use or ownership (separate record).","evidenceIds":["e4"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1248586) is dated from 1 January 2015 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429110) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the text of art. 12, § 2 in the future version (version 1429110, passage p-d93c40f6af05e1eb8a4f2ccb, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1248586) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).","VLAREBO art. 50 (Codex 1356479, version from 1 April 2019) is quoted only in part; its other elements (time of acquisition, statements in the deed, nature and perceptibility of the contamination, nature of the installation, prior knowledge, documents, acquisition of a risk land without an orienting soil investigation) were read but not restated. That a construction company's professional knowledge may weigh against it under element 4° is an inference, not a finding of the text.","Negative scenario: an owner that bought land knowing of the contamination (or ought to have known, for example from the deed) does not meet condition 3° and is not exempt under § 2.","Exceptions checked in arts. 11, 12 (§§ 3-5), 16, 105 and 110: only § 3 derogates from the exemption itself.","Procedure: VLAREBO art. 51 (90 days after OVAM's letter, lk-cb31ffc5-6c15-4aed-9752-5e14fdc95920, unreviewed).","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-638cdfd5-38c0-48f0-b926-6177de8d51e8","evidenceIds":["e1"],"note":"Art. 12, § 2 states the owner 'is niet verplicht' to carry out the investigation or remediation that lk-638cdfd5-38c0-48f0-b926-6177de8d51e8 places on the owner."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 50, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f6406e26-57ed-4de7-9fb6-701c9707a02f

- inputSha256: `532bb217d3a9cc4a9cb2ca3ba7f6472e3ca5197c4ec45ff4590fb70e29b7386f`
- dependencyDigests: `{"lk-da6c82f9-9a21-4419-bb85-14a427d6982b": "e05ab63119d5d18fdbf1d9953363b7c0155644a40bdbc38088eed11241fed390"}`
- passages: flemish-soil-decree-2006/p-1f807c3873f43dc7b465a623 (context), flemish-soil-decree-2006/p-3f70e56047fefa3b9914aa1d (cited), flemish-soil-decree-2006/p-12851653f73f807507d24bea (context), flemish-soil-decree-2006/p-4861674f5752aac13d119f17 (cited), flemish-soil-decree-2006/p-a2be85c2c69ac81a0705d1c5 (context), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (cited), flemish-soil-decree-2006/p-78dea8af94d7194f806eee93 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (context), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (cited), flemish-soil-decree-2006/p-e287476522d8097d5552494e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6406e26-57ed-4de7-9fb6-701c9707a02f","kind":"exception","title":"Soil Decree art. 12, § 1, third paragraph (current version from 1 January 2015; the future version, commencement unknown, keeps this wording): the operator's exemption rules apply mutatis mutandis to the user, so the user is not obliged to carry out the descriptive soil investigation or soil remediation of new soil contamination if OVAM finds that the user cumulatively did not cause it and that it arose before the user became user, with partial exemption for part of the contamination","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 1. De exploitant is niet verplicht om het beschrijvende bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief voldoet aan de voorwaarden, vermeld in het eerste lid, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-4861674f5752aac13d119f17","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 11, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker werden vrijgesteld van de verplichting op grond van artikel 12, § 1 : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"17° gebruiker :\na) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;\nb) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;"}],"actor":{"text":"The user (gebruiker, art. 2, 17°) referred to in art. 11, first paragraph, 2°.","evidenceIds":["e1","e6"]},"action":{"text":"Is not obliged to carry out the descriptive soil investigation or the soil remediation when OVAM so finds.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applied mutatis mutandis to the user: OVAM finds, on the basis of the land's file or the user's reasoned position, that the user cumulatively did not cause the contamination itself and that it arose before the user became user of the land. The text of § 1 says 'exploitant'; reading it as 'gebruiker' follows from the 'overeenkomstige toepassing' in the third paragraph.","evidenceIds":["e1","e2"]},{"text":"Where the conditions are met for part of the contamination, the user is exempted for that part.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Art. 12, § 3: the user is nevertheless obliged if OVAM shows that a legal predecessor caused the contamination or that it arose while a legal predecessor had the land in operation, use or ownership (separate record).","evidenceIds":["e4"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1248586) is dated from 1 January 2015 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429110) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the text of art. 12, § 1, third paragraph in the future version (version 1429110, passage p-f1af77cb8f3329521a605975, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1248586) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).","When the operator and the user are both exempted, the duty passes to the owner under art. 11, first paragraph, 3°.","Procedure: VLAREBO art. 51 (90 days after OVAM's letter, lk-cb31ffc5-6c15-4aed-9752-5e14fdc95920, unreviewed).","Negative scenario: a company leasing a yard that itself spilled fuel there after taking up the lease caused the contamination and is not exempt as user.","Exceptions checked in arts. 11, 12 (§§ 3-5), 16, 105 and 110: only § 3 derogates from the exemption itself.","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","Construction relevance and its limit: a construction or field-service company is concerned most clearly where it operates a permit- or notification-bound installation or activity on its own yard or depot, holds a lease or other real or personal right on land, or owns land. Whether a contractor that only carries out works on a client's land is a 'gebruiker' (art. 2, 17°) is not settled by the archived text and is treated as unknown.","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-da6c82f9-9a21-4419-bb85-14a427d6982b","evidenceIds":["e1","e5"],"note":"Art. 11, 3° refers to the user being exempted 'op grond van artikel 12, § 1', which applies to the user through § 1, third paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25

- inputSha256: `3382d350e9fbc04b2feb4148e93240b22b820a44be65d43d6d35bed5c7aae024`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-c5803b5221c7ce3804a8e1e8 (context), flemish-soil-decree-2006/p-aaa729f70ffdbec0071a2e19 (cited), flemish-soil-decree-2006/p-0ebf46cecadaf3691d40b3e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25","kind":"exception","title":"Accelerated risk land transfer procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-aaa729f70ffdbec0071a2e19","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd."}],"actor":{"text":"Party seeking risk land transfer","evidenceIds":["e1"]},"action":{"text":"Transfer despite article 104(2) or 109(2) restrictions is possible if accelerated procedure in paragraphs 2–5 followed.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 115. (Codex version 1505141; publisher start 2024-06-22T00:00:00, end 2999-12-31T00:00:00). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 115, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fea057ef-38ce-496b-a0c0-cc80d62e9a58

- inputSha256: `1be4fe00a2ad91fcc09c5ca9fc0457e468a2e9791981b512142944839728232f`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-afbbbca6a379b2bcccfa9445 (context), flemish-soil-decree-2006/p-7e9c803f27d5726fe378b9f5 (cited), flemish-soil-decree-2006/p-b3e0cb660bbb4244bdd9bebc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fea057ef-38ce-496b-a0c0-cc80d62e9a58","kind":"reference","title":"OVAM ex officio investigation after exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-7e9c803f27d5726fe378b9f5","versionId":"1505151","versionStart":"2024-06-22","quote":"In geval van een vrijstelling van de onderzoeksplicht, vermeld in artikel 31, § 1, kan de OVAM beslissen om ambtshalve een oriënterend bodemonderzoek uit te voeren of de grond op te nemen in een site met het oog op de uitvoering van een siteonderzoek."}],"actor":{"text":"OVAM","evidenceIds":["e1"]},"action":{"text":"May conduct exploratory investigation ex officio or include land in a site for investigation when article 31(1) exemption applies.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 156. (Codex version 1505151; publisher start 2024-06-22T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 156, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-367e5b093e4fd471f6feb8d6 (context by lk-55a0d7f3-109f-4cfe-9a49-d17a5fd6b53b)

```text
Het bedrag van de retributie voor het verstrekken van digitale informatie uit het Grondeninformatieregister via het e-loket van de OVAM met toepassing van artikel 20 bedraagt 50 euro per rapport.
Het bedrag van de retributie wordt betaald via een lopende rekening bij de OVAM.
```

### flemish-vlarebo-2007 p-3363fcbdc7befe524c99e751 (cited by lk-55a0d7f3-109f-4cfe-9a49-d17a5fd6b53b)

```text
De in gebreke blijvende plichtige of aansprakelijke persoon moet de verschuldigde retributie storten op het rekeningnummer van de OVAM met vermelding van zijn naam en de identificatie van de grond waarop het ambtshalve optreden van de OVAM betrekking heeft.
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-55a0d7f3-109f-4cfe-9a49-d17a5fd6b53b)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-5ad870ce-8a2c-4fe2-ae17-16438461e650)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-5ad870ce-8a2c-4fe2-ae17-16438461e650)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-5ad870ce-8a2c-4fe2-ae17-16438461e650)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-c4b5c293552bad510c250e43 (context by lk-82141ab7-c789-40fe-95bd-a9bcd96db281, lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6)

```text
De verkeerstekens worden geplaatst door de overheid die het beheer over de weg heeft.
Verkeerstekens op een kruispunt waar wegen van verschillende wegbeheerders samenkomen, worden evenwel geplaatst door de hoogste overheid die één of meer van de samenkomende wegen beheert.
Verkeerstekens die betrekking hebben op de in artikel 6 van dit decreet bedoelde wegen worden door het Vlaamse Gewest geplaatst.
In afwijking van de vorige leden, kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeente eveneens toelaten verkeerstekens te plaatsen op provincie- of gewestwegen of de in artikel 6, eerste lid, van dit decreet bedoelde wegen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-acdcc323c1d8e63d83885564 (cited by lk-82141ab7-c789-40fe-95bd-a9bcd96db281, lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6)

```text
Verkeersbelemmeringen worden aangeduid door degene die ze heeft doen ontstaan. Ingeval hij hierin tekortschiet neemt de overheid die het beheer over de weg heeft die verplichting op zich.
Werken in uitvoering op de openbare weg worden aangeduid door degene die de werken uitvoert.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-028d9b04174da38322faa5a4 (context by lk-82141ab7-c789-40fe-95bd-a9bcd96db281, lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6)

```text
Overeenkomstig artikel 15 van de gecoördineerde wetten van 16 maart 1968 betreffende de politie over het wegverkeer worden de verkeerstekens met betrekking tot overwegen en kruisingen met spoorwegen ter hoogte van deze overwegen en kruisingen geplaatst door de exploitant van de spoorweg. Op een afstand van deze overwegen en kruisingen, worden deze verkeerstekens geplaatst door de overheid die het beheer over de weg heeft.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-7e9fd63c04d80dd7c2e7af45 (cited by lk-82141ab7-c789-40fe-95bd-a9bcd96db281, lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6)

```text
Dit decreet regelt een gewestaangelegenheid.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-3e6ec4fb0300b26c5ccc4b00 (context by lk-82141ab7-c789-40fe-95bd-a9bcd96db281, lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6)

```text
In dit decreet wordt verstaan onder :
1°gewestweg : openbare weg die wordt beheerd door het Vlaamse Gewest;
2° autosnelweg : gewestweg die bij de categorie van de autosnelwegen is ingedeeld overeenkomstig artikel 1 van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen;
3° provincieweg : openbare weg die wordt beheerd door de provincie;
4° gemeenteweg : openbare weg die wordt beheerd door de gemeente;
5° plaatsing : het plaatsen of wegnemen van verkeerstekens.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-012c9649bf4573273f082f6c (context by lk-82141ab7-c789-40fe-95bd-a9bcd96db281, lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6)

```text
In artikel 12 van de gecoördineerde wetten van 16 maart 1968 betreffende de politie over het wegverkeer worden na de woorden "krachtens de artikelen 2 en 3 van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen" de volgende woorden ingevoegd : ", of krachtens het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens".
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-5566286e9ed06aec86bcb6e1 (cited by lk-82141ab7-c789-40fe-95bd-a9bcd96db281, lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6)

```text
De Vlaamse Regering bepaalt de datum waarop dit decreet in werking treedt.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-7e457991cce9dea11f8d2e0c (context by lk-82141ab7-c789-40fe-95bd-a9bcd96db281, lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6)

```text
§ 1. Onder voorbehoud van artikel 6, stelt de gemeente de aanvullende reglementen vast op de gemeentewegen die zich op haar grondgebied bevinden.
In afwijking van artikel 43, § 2, 2°, van het Gemeentedecreet van 15 juli 2005 kan de gemeenteraad die bevoegdheid toevertrouwen aan het college van burgemeester en schepenen.
De gemeente deelt de tekst van de aanvullende reglementen op de gemeentewegen mee aan de Vlaamse Regering.
De gemeente vermeldt in die mededeling de locaties waar ze de verkeersborden ter uitvoering van het aanvullend reglement plaatst.
```

### flemish-soil-decree-2006 p-8881315440d742f4bfe95c7a (context by lk-a5f67aec-a297-4b74-adc9-d6d73a2b6e79)

```text
Als de doelstellingen van de maatregelen, vermeld in artikel 82sexies, worden bereikt, levert de OVAM een eindverklaring af waarin de resultaten van de uitgevoerde maatregelen worden vastgesteld. De OVAM bezorgt de eindverklaring aan de aanvrager en het Fonds.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-d6a9228aef82a386affbb111 (cited by lk-a5f67aec-a297-4b74-adc9-d6d73a2b6e79)

```text
In het kader van een overdracht van een risicogrond zijn de bepalingen van artikel 104 tot en met 115 niet van toepassing voor/op de bodemverontreiniging waarvoor het Fonds een aanvraag tot tussenkomst in het kader van titel III van het samenwerkingsakkoord van 25 juli 2018 ontvankelijk en volledig heeft verklaard.
```

### flemish-soil-decree-2006 p-6b8e210b7f4525e4e4c4908b (context by lk-a5f67aec-a297-4b74-adc9-d6d73a2b6e79)

```text
De OVAM en het Fonds maken praktische afspraken over de uitwisseling van informatie verkregen in het kader van de uitvoering van de bepalingen van deze afdeling.
```

### flemish-soil-decree-2006 p-7e9c803f27d5726fe378b9f5 (cited by lk-a9bf7ebf-34f8-4aa7-882b-53c5e3e63098, lk-fea057ef-38ce-496b-a0c0-cc80d62e9a58)

```text
In geval van een vrijstelling van de onderzoeksplicht, vermeld in artikel 31, § 1, kan de OVAM beslissen om ambtshalve een oriënterend bodemonderzoek uit te voeren of de grond op te nemen in een site met het oog op de uitvoering van een siteonderzoek.
De vrijstelling van de bodemonderzoeksverplichting, vermeld in artikel 31, §1 en §2, die de eigenaar of de verwerver krachtens artikel 31, §3 of §4, heeft verkregen, vervalt van rechtswege voor de betrokken eigenaar of verwerver bij vast- stelling conform artikel 172 dat hij geen gevolg geeft aan het bevel van de OVAM, vermeld in artikel 171. In dat geval heeft de betrokken eigenaar of verwerver van rechtswege de verplichting om het oriënterend bodemonderzoek uit te voeren binnen de door OVAM bepaalde termijn.
```

### flemish-soil-decree-2006 p-b3e0cb660bbb4244bdd9bebc (cited by lk-a9bf7ebf-34f8-4aa7-882b-53c5e3e63098, lk-fea057ef-38ce-496b-a0c0-cc80d62e9a58)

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

### flemish-soil-decree-2006 p-3e1e67f8a595e9e6ed4652cf (context by lk-aeef87c6-9105-4fc2-badc-16385da2126c, lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f)

```text
§ 2. In het geval, vermeld in paragraaf 1, wordt in het bodemsaneringsproject een project- m.e.r.-screening opgenomen waarin voor de voorgenomen activiteiten, vermeld in paragraaf 1, wordt aangegeven of er al dan niet aanzienlijke effecten voor mens en milieu te verwachten zijn. De inhoud van de project-m.e.r.-screening wordt nader geregeld in de standaardprocedure voor het bodemsaneringsproject.
```

### flemish-soil-decree-2006 p-b01a9a10a624bb0e26a21a06 (context by lk-b374a34a-3ba2-4bf5-a129-8ead02d482bb)

```text
Om redenen van bodembescherming kunnen het Vlaamse Gewest, de provincies en de gemeenten onroerende goederen verwerven door onteigening voor het algemeen nut.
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

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-44f7e9e233a6a0c33e63aefc (cited by lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6)

```text
De kosten, verbonden aan het plaatsen, onderhouden en vernieuwen van de verkeerstekens, worden gedragen door de overheid die ze heeft geplaatst.
De kosten van de aanduiding van de verkeersbelemmering die de overheid die het beheer over de weg heeft, heeft gedaan ingeval degene die de hindernis heeft doen ontstaan dit nalaat, worden evenwel door die laatste gedragen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-0c3ae8d803aed96d20c5818e (context by lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6)

```text
De aanvullende reglementen en de locaties van de verkeersborden worden opgenomen in een gegevensbank die beheerd wordt door de overheidsdienst die de Vlaamse Regering heeft aangewezen.
De Vlaamse Regering bepaalt de nadere regels met betrekking tot het beheer, de werking, en de toegang tot de gegevensbank.
```

### flemish-soil-decree-2006 p-13e51997d1c93dcd4f24d7c6 (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 5. De exploitant, vermeld in § 2, is niet verplicht om op de aanmaning tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering en de eventuele nazorg in te gaan, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij de grond in exploitatie heeft genomen. Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan die voorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
In afwijking van het eerste lid is de exploitant, vermeld in § 2, alsnog verplicht in te gaan op de aanmaning tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering en de eventuele nazorg, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie had.
De Vlaamse Regering stelt nadere regelen vast betreffende de behandeling van de aanvraag van de vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering en de eventuele nazorg uit te voeren. De Vlaamse Regering kan een termijn vaststellen waarbinnen de aanvraag tot vrijstelling, op straffe van onontvankelijkheid, bij de OVAM moet worden ingediend.
```

### flemish-soil-decree-2006 p-fee08f0fb91634344777a0e5 (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9be3b495b3658523159c337e (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :
1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;
2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs.
De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag.
```

### flemish-soil-decree-2006 p-947cea77898d49958aee24c6 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in artikelen 126 en 127, beroep indienen bij de Vlaamse Regering overeenkomstig artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-79fe547ed71c75817acf51e2 (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend.
```

### flemish-soil-decree-2006 p-60d959765e9fd812090cc1a8 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
Bodemsaneringswerken worden uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de voorwaarden en de termijn vermeld in het conformiteitsattest en de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek aan dergelijke standaardprocedure worden de bodemsaneringswerken uitgevoerd volgens een code van goede praktijk.
```

### flemish-soil-decree-2006 p-f5d0c1bcb437888ef9852571 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 4. De uitspraak wordt op de wijze, vastgesteld krachtens artikel 51, bekendgemaakt.
```

### flemish-soil-decree-2006 p-e354834b6aef262b42c395a0 (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet.
Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd.
```

### flemish-soil-decree-2006 p-4b3e197738f65128461ebd22 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 2. Binnen een termijn van veertien dagen na ontvangst van het beroep wordt de indiener van het beroep door de Vlaamse Regering of de daartoe gemachtigde ambtenaar in kennis gesteld over de ontvankelijkheid van het beroep.
```

### flemish-soil-decree-2006 p-ee692fe745af6021a41f48ef (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan.
In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan.
```

### flemish-soil-decree-2006 p-77e160a1c0cd4549bcb8e9b6 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 2. Binnen een termijn van negentig dagen na de verzendingsdatum van de kennisgeving van het ontvankelijk beroep doet de Vlaamse Regering uitspraak over het beroep. De beslissing wordt binnen tien dagen na de datum ervan ter kennis gebracht van alle personen en overheidsorganen die in kennis werden gesteld van het ontvankelijke beroep.
```

### flemish-soil-decree-2006 p-a237270a7b9f6297d0ff84d7 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0, lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-dc2eae13-080c-4203-b654-dd5ad382d744, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f)

```text
§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt.
```

### flemish-soil-decree-2006 p-aeb9447882a808f53b660a05 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 4. Als de OVAM op basis van het oriënterend bodemonderzoek van oordeel is dat er duidelijke aanwijzingen zijn dat de risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, of door een ernstige nieuwe of historische bodemverontreiniging, maant ze binnen een termijn van zestig dagen na ontvangst van de ontvankelijke melding van sluiting de exploitant, vermeld in § 2, aan om een beschrijvend bodemonderzoek uit te voeren.
Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek of het verslag van oriënterend en beschrijvend bodemonderzoek van oordeel is dat de nieuwe bodemverontreiniging de bodemsaneringsnormen overschrijdt of dat er sprake is van een ernstige nieuwe of historische bodemverontreiniging, maant ze de exploitant, vermeld in § 2, binnen een termijn van zestig dagen na ontvangst van het verslag van beschrijvend bodemonderzoek of het verslag van oriënterend en beschrijvend bodemonderzoek aan om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
Op verzoek van de OVAM stelt de exploitant financiële zekerheden tot waarborg van de uitvoering van zijn verplichtingen, vermeld in het eerste en tweede lid. De Vlaamse Regering bepaalt de wijze waarop die financiële zekerheden worden gesteld.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
```

### flemish-soil-decree-2006 p-292473e84b99ea6b00d6bbdc (context by lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd)

```text
De bepalingen van artikel 9 tot en met 27quinquies, artikel 47 tot en met 68 en artikel 92 zijn van overeenkomstige toepassing op bodemsanering op siteniveau.
```

### flemish-soil-decree-2006 p-d6126be75542f236d9435a1b (cited by lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd)

```text
De toepassing van dit hoofdstuk heeft geen schorsend effect op de toepassing van de bepalingen van dit decreet op een grond die deel uitmaakt van een site, behalve in geval van een uitdrukkelijk andersluidende beslissing van de OVAM. De OVAM garandeert zo nodig een optimale coördinatie.
Voor de overdracht van de risicogronden die van de site deel uitmaken, kan de OVAM vrijstelling verlenen van de onderzoeksplicht, vermeld in artikel 29, 30 en 102, § 1.
```

### flemish-soil-decree-2006 p-8e87edcaca29d0bd705325a2 (context by lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd)

```text
Alle belanghebbenden kunnen tegen de volgende beslissingen van de OVAM beroep indienen bij de Vlaamse Regering:
1° de conformverklaring van het bodemsaneringsproject of van het beperkt bodemsaneringsproject;
2° de vaststelling van de voorwaarden en de termijn voor de uitvoering van de bodemsaneringswerken.
```

### flemish-soil-decree-2006 p-efab74f12874401c32b08165 (context by lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd, lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
...
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (cited by lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd, lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f)

```text
In dit decreet wordt verstaan onder :
1° bodem : vaste deel van de aarde met inbegrip van het grondwater, en de andere bestanddelen en organismen die er zich in bevinden;
2° waterbodem : waterbodem, zoals gedefinieerd in het decreet van 18 juli 2003 betreffende het integraal waterbeleid;
3° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
4° bodemverontreiniging : aanwezigheid van stoffen of organismen, veroorzaakt door menselijke activiteiten, op of in de bodem of opstallen, die de kwaliteit van de bodem op rechtstreekse of onrechtstreekse wijze nadelig beïnvloeden of kunnen beïnvloeden;
5° ernstige bodemverontreiniging : bodemverontreiniging die een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu.
Bij de evaluatie van de ernst van de bodemverontreiniging wordt in concreto rekening gehouden met :
a) de kenmerken, functies, bestemmingen en eigenschappen van de bodem;
b) de aard en de concentratie van de verontreinigingsfactoren;
c) de mogelijkheid op verspreiding van de verontreinigingsfactoren;
6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;
7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;
8° gemengde bodemverontreiniging : bodemverontreiniging die tot stand gekomen is gedeeltelijk voor 29 oktober 1995 en gedeeltelijk na 28 oktober 1995;
9° grond : de bodem of de opstallen die zich op of in de bodem bevinden, met uitzondering van de opstallen die door de Vlaamse Regering worden bepaald;
10° verontreinigde gronden : gronden waar de bodemverontreiniging tot stand kwam en gronden waar de verontreinigende stoffen of organismen zich hebben verspreid of waar de bodemverontreiniging schadelijke gevolgen heeft;
11° grond waar de bodemverontreiniging tot stand kwam : grond waar een emissie plaatsvindt of heeft plaatsgevonden die rechtstreeks of onrechtstreeks de bodem heeft verontreinigd;
12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;
13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;
14° risico-inrichtingen : fabrieken, werkplaatsen, opslagplaatsen, machines, installaties, toestellen en handelingen die een verhoogd risico op bodemverontreiniging kunnen inhouden en die voorkomen op een lijst die de Vlaamse Regering opstelt;
15° site : verzameling van verontreinigde gronden of potentieel verontreinigde gronden, vastgesteld krachtens dit decreet;
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (cited by lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd, lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f)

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

### flemish-soil-decree-2006 p-1f807c3873f43dc7b465a623 (context by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f)

```text
Dit decreet wordt aangehaald als: Bodemdecreet van 27 oktober 2006.
```

### flemish-soil-decree-2006 p-3f70e56047fefa3b9914aa1d (cited by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-f2ccf404-3331-4d71-bf3f-8a85a503de04, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f)

```text
§ 1. De exploitant is niet verplicht om het beschrijvende bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief voldoet aan de voorwaarden, vermeld in het eerste lid, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker.
```

### flemish-soil-decree-2006 p-12851653f73f807507d24bea (cited by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-f2ccf404-3331-4d71-bf3f-8a85a503de04, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f)

```text
§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;
3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd. De Vlaamse Regering kan bepalen met welke elementen rekening moet worden gehouden bij de beoordeling of de eigenaar niet op de hoogte was of niet op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving;
4° ...
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de eigenaar voor een deel van de bodemverontreiniging cumulatief voldoet aan de voorwaarden, vermeld in het eerste lid, wordt de eigenaar voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
```

### flemish-soil-decree-2006 p-4861674f5752aac13d119f17 (cited by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-f2ccf404-3331-4d71-bf3f-8a85a503de04, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f)

```text
§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 11, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had.
```

### flemish-soil-decree-2006 p-a2be85c2c69ac81a0705d1c5 (context by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-f2ccf404-3331-4d71-bf3f-8a85a503de04, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f)

```text
§ 4. Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in § 1 tot en met § 3, een beroep indienen bij de Vlaamse Regering overeenkomstig artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-0d1572ded0d328df61e44ef8 (cited by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-dc2eae13-080c-4203-b654-dd5ad382d744, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f)

```text
De verplichting om in de gevallen, vermeld in artikel 9, met betrekking tot de verontreinigde gronden een beschrijvend bodemonderzoek en bodemsanering uit te voeren, rust op de volgende personen :
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant, vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant werd vrijgesteld van de verplichting op grond van artikel 12, § 1 : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker werden vrijgesteld van de verplichting op grond van artikel 12, § 1 : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
Als de zelfstandige saneringsplicht, vermeld in artikel 9, niet onverwijld wordt uitgevoerd, kan de OVAM de saneringsplichtige, vermeld in het eerste lid, wijzen op zijn zelfstandige saneringsplicht en hierbij de termijn bepalen waarbinnen het beschrijvend bodemonderzoek of de bodemsanering wordt uitgevoerd. Alle belanghebbenden kunnen tegen deze beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-78dea8af94d7194f806eee93 (context by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-dc2eae13-080c-4203-b654-dd5ad382d744, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f)

```text
§ 1. Een oriënterend bodemonderzoek heeft tot doel uit te maken of er duidelijke aanwijzingen zijn voor de aanwezigheid van bodemverontreiniging.
```

### flemish-soil-decree-2006 p-538201fd0ff013232e300e21 (cited by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 1. Wie bodemverontreiniging heeft veroorzaakt, is aansprakelijk voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt.
```

### flemish-soil-decree-2006 p-00f315c45b74f019ecac6e33 (cited by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 2. Als de emissie waardoor de bodemverontreiniging tot stand is gebracht afkomstig is van een inrichting of activiteit die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, is de exploitant van de inrichting of activiteit, vermeld in titel V, echter aansprakelijk.
```

### flemish-soil-decree-2006 p-935bc585d513ad41f4d0e95d (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 3. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 12, § 1 of § 2, kan oplopen op basis van voor dit decreet van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt.
```

### flemish-soil-decree-2006 p-c548b93771d98526c76d439c (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 3. De Vlaamse Regering stelt nadere regelen vast betreffende het beheer en de toegankelijkheid van de gemeentelijke inventaris. De Vlaamse Regering kan ook bepalen welke niet-risicogronden in de gemeentelijke inventaris worden opgenomen.
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-soil-decree-2006 p-638906df8d1b006ada7e623b (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 5. De bepalingen van artikel 12, § 5, zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-cd3d670d7d2b5fc04d11d1c0 (cited by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 1. De aansprakelijkheid voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, het waterbodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt, wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995.
```

### flemish-soil-decree-2006 p-e39af1f37324af9f3400134b (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 2. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 23, § 1 of § 2, kan oplopen op basis van de voor 29 oktober 1995 van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond, wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt.
```

### flemish-soil-decree-2006 p-57b7c3e74700a3ce3dc6c76c (context by lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f)

```text
§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 104 heeft plaatsgevonden.
```

### flemish-soil-decree-2006 p-9ac023e6425904203235d8f3 (cited by lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f)

```text
§ 1. Als het bodemsaneringsproject activiteiten omvat waarvoor met toepassing van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of op basis van de beslissing van de OVAM, vermeld in artikel 47bis, § 3, een project-MER moet worden opgesteld, gelden, in afwijking van artikel 4.4.3, 4.4.5, §2, artikel 4.4.7, 4.4.9 en 4.5.1 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, de bepalingen, vastgesteld bij en krachtens dit decreet, en zijn artikel 4.3.3, §5 en §6, artikel 4.3.6, §1, en artikel 4.4.3, §6, van het voormelde decreet van overeenkomstige toepassing, met dien verstande dat "initiatiefnemer" gelezen moet worden als "de persoon die tot bodemsanering overgaat".
```

### flemish-soil-decree-2006 p-69ce5045289f876e7699f356 (cited by lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f)

```text
§ 2. In het geval, vermeld in paragraaf 1, kan de persoon die tot bodemsanering overgaat voor hij het bodemsaneringsproject betekent, de OVAM verzoeken een advies uit te brengen over de inhoud van de gegevens die het bodemsaneringsproject als gevolg daarvan moet bevatten. De OVAM raadpleegt in dat verband de persoon die tot bodemsanering overgaat en de instanties die de Vlaamse Regering heeft aangewezen voor ze haar advies uitbrengt. Het feit dat de OVAM een advies heeft uitgebracht belet niet dat ze vervolgens om meer informatie kan verzoeken.
In ieder geval worden in het bodemsaneringsproject de gegevens opgenomen, vermeld in artikel 4.4.5, §2, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-soil-decree-2006 p-f80d129330c5a1eba447b446 (context by lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f)

```text
§ 1. Na afloop van het openbaar onderzoek en na ontvangst van de adviezen, vermeld in artikel 49, en uiterlijk negentig dagen na ontvangst van het ontvankelijk en volledig bodemsaneringsproject, spreekt de OVAM zich uit over de conformiteit van het bodemsaneringsproject met de bepalingen van dit decreet. De OVAM legt aanvullingen op of wijzigingen aan het bodemsaneringsproject op, of levert een conformiteitsattest af.
```

### flemish-soil-decree-2006 p-f94e5b10442cf446831f0690 (cited by lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f)

```text
§ 3. Op basis van de project-m.e.r.-screening neemt de OVAM een beslissing of een project-MER moet worden opgesteld. De OVAM neemt die beslissing op het ogenblik van en als onderdeel van de beslissing van de ontvankelijkheid en volledigheid van het bodemsaneringsproject. De beslissing of al dan niet een project-MER moet worden opgesteld, wordt ter beschikking gesteld van het publiek.
Als besloten wordt dat een project-MER moet worden opgesteld, bevat de beslissing van de OVAM, vermeld in het eerste lid, de belangrijkste redenen waarom een project-MER moet worden opgesteld, waarbij verwezen wordt naar de relevante criteria, vermeld in bijlage I bij het decreet van 5 april 1995 houdende algemene bepalingen inzake het milieubeleid.
Als besloten wordt dat er geen project-MER hoeft te worden opgesteld, bevat de beslissing van de OVAM de belangrijkste redenen waarom er geen project-MER hoeft te worden opgesteld, waarbij verwezen wordt naar de relevante criteria, vermeld in bijlage I bij het voormelde decreet, en, als de exploitant die heeft voorgesteld, de kenmerken van het project of de geplande maatregelen om te vermijden of te voorkomen wat anders wellicht aanzienlijke nadelige milieueffecten zouden zijn geweest.
De OVAM houdt bij de beslissing, vermeld in het eerste lid, als dat relevant is, rekening met de resultaten van voorafgaande controles die zijn verricht of beoordelingen van de effecten op het milieu die zijn gemaakt met toepassing van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake het milieubeleid of met toepassing van andere gewestelijke of federale regelgeving.
Er hoeft geen project-MER te worden opgesteld als de OVAM van oordeel is dat een toetsing aan de criteria, vermeld in bijlage I van het voormelde decreet, uitwijst dat het voorgenomen project geen aanzienlijke gevolgen kan hebben voor het milieu en een project-MER redelijkerwijze geen nieuwe of bijkomende gegevens over aanzienlijke milieueffecten kan bevatten.
De beslissing dat een project-MER moet worden opgesteld, heeft van rechtswege de onvolledigheid van het bodemsaneringsproject tot gevolg.
```

### flemish-soil-decree-2006 p-c755b3cabfb0f7fb15bca131 (context by lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f)

```text
§ 1. Het bodembeleid is het beleid gericht op een duurzaam bodembeheer waarbij tegemoet gekomen wordt aan de behoeften van de huidige generaties zonder de mogelijkheden van toekomstige generaties om aan hun behoeften te voldoen in gedrang te brengen. Daarvoor dient het beleid de kwaliteit van de bodem door bodemsanering en bodembescherming te verzekeren, te behouden en te herstellen, zodat onze bodems in de toekomst nog zoveel mogelijk functies kunnen uitoefenen en er nog verschillende types landgebruik mogelijk blijven. Tevens is het bodembeleid er op gericht een zo breed mogelijk maatschappelijk draagvlak te scheppen, waarbij educatie en voorlichting van de doelgroepen inzake bodembeheer wordt gestimuleerd.
```

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (context by lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f)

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

### flemish-soil-decree-2006 p-d6859018a23a37f58f2e6b49 (context by lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 1. De Vlaamse Regering stelt bodemsaneringsnormen vast. Deze bodemsaneringsnormen beantwoorden aan een niveau van bodemverontreiniging dat een aanmerkelijk risico inhoudt van negatieve effecten voor de mens of het milieu, gelet op de kenmerken van de bodem en de functies die deze vervult.
```

### flemish-soil-decree-2006 p-274a0d517be488b80925f489 (cited by lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 2. Als er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, wordt onverwijld een beschrijvend bodemonderzoek uitgevoerd.
```

### flemish-soil-decree-2006 p-a7dfa620d8ce06db27a9f853 (cited by lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 3. Als het beschrijvend bodemonderzoek aantoont dat de bodemsaneringsnormen overschreden zijn, wordt onverwijld overgegaan tot bodemsanering.
```

### flemish-soil-decree-2006 p-b90ecb9ce532f1fb744acb67 (context by lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 4. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan bodemsaneringsnormen kan worden getoetst of als voor verontreinigende stoffen geen bodemsaneringsnormen zijn vastgesteld, geldt het saneringscriterium, vermeld in artikel 19, § 1 en § 2.
```

### flemish-soil-decree-2006 p-c131c6ea2ae4af0d11c30f14 (cited by lk-da6c82f9-9a21-4419-bb85-14a427d6982b)

```text
§ 5. De bepalingen van § 2 en § 4 zijn niet van toepassing op schadegevallen die conform de bepalingen van artikel 74 tot en met 82 worden behandeld.
```

### flemish-soil-decree-2006 p-78c424dada467c41a117b496 (context by lk-da6c82f9-9a21-4419-bb85-14a427d6982b)

```text
§ 1. Om de verspreiding van bodemverontreiniging te beheersen en het duurzame gebruik van bodemmaterialen te bevorderen stelt de Vlaamse Regering nadere regelen vast betreffende de voorwaarden voor het gebruik van bodemmaterialen, de procedure voor het traceren van bodemmaterialen en de taken die een bodembeheerorganisatie, tussentijdse opslagplaats, grondreinigingscentrum en inrichting voor de opslag en behandeling van bagger- en ruimingsspecie als vermeld in artikel 139 hierbij vervult.
Bij het bepalen van nadere regels betreffende de voorwaarden voor het gebruik van bodemmaterialen, vermeld in het eerste lid, kan de Vlaamse Regering waarden voor het gebruik van bodemmaterialen vaststellen.
De waarden voor vrij gebruik van bodemmaterialen zijn gelijk aan de richtwaarden voor bodemkwaliteit, vermeld in artikel 3, §2.
```

### flemish-soil-decree-2006 p-12efa0a57e1be1d0aa94dcab (context by lk-e70f8c51-92f3-4755-88a1-2699ab3b27af)

```text
Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan elke belanghebbende tegen de beslissingen van de OVAM, vermeld in artikel 58, § 1, en de beslissingen van de OVAM, genomen krachtens artikel 59, bij de Vlaamse Regering een beroep indienen overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-a4e58a1ec9e4c885bd802b7e (cited by lk-e70f8c51-92f3-4755-88a1-2699ab3b27af)

```text
Als de OVAM tijdens de uitvoering van de bodemsaneringswerken op basis van eigen bevindingen of op basis van een verslag van de bodemsaneringsdeskundige onder wiens leiding de bodemsaneringswerken worden uitgevoerd, van oordeel is dat de maatregelen ter behandeling van de bodemverontreiniging, vermeld in het conformverklaard bodemsaneringsproject of het conformverklaard beperkt bodemsaneringsproject, niet of in onvoldoende mate leiden tot de resultaten vastgelegd in het conformiteitsattest, kan ze de verplichting opleggen om binnen een welbepaalde termijn een voorstel tot kleine of grote wijziging of aanvulling van het conformverklaard bodemsaneringsproject of conformverklaard beperkt bodemsaneringsproject op te stellen en bij de OVAM in te dienen.
In voorkomend geval kan de OVAM de verplichting opleggen om binnen een welbepaalde termijn een nieuw bodemsaneringsproject of nieuw beperkt bodemsaneringsproject op te stellen en aan de OVAM te bezorgen.
```

### flemish-soil-decree-2006 p-83d5f8b683a96fb93e7be36d (context by lk-e70f8c51-92f3-4755-88a1-2699ab3b27af)

```text
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in artikelen 63 en 64, een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-vlarebo-2007 p-db81d485ae02e4900589b970 (context by lk-f2ccf404-3331-4d71-bf3f-8a85a503de04)

```text
Bij de evaluatie van de beste beschikbare technieken die geen overmatige kosten met zich meebrengen, moet rekening worden gehouden met al de volgende elementen :
1° de verschillende lokaal-milieuhygiënische criteria van de beschouwde technieken, zoals :
a) de mate waarin de decretale doelstellingen behaald worden;
b) de totale vuilvrachtvermindering;
c) de rechtstreekse emissie naar andere milieucompartimenten;
d) de tijd die nodig is om de bodem te saneren, rekening houdend met eventueel geldende beleidsdoelstellingen;
2° de verschillende regionaal/globaal-milieuhygiënische criteria van de beschouwde technieken, zoals :
a) het verbruik van grondstoffen en gerecycleerde materialen;
b) de productie van niet-herbruikbaar afval tijdens de sanering;
3° de verschillende technische en maatschappelijke criteria van de beschouwde technieken, zoals :
a) de mogelijke hinder voor de omgeving tijdens de sanering;
b) de eventuele beperkingen op het gebruik van de grond na de bodemsanering;
c) de mate waarin bij de uitvoering onbedoelde schade kan worden vermeden;
d) de noodzakelijke maatregelen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;
4° de kosten van de uitvoering van de bodemsanering en de eventuele bijkomende kosten die gekoppeld zijn aan de restverontreiniging.
```

### flemish-vlarebo-2007 p-a8969f1c5ffec58f557c8391 (cited by lk-f2ccf404-3331-4d71-bf3f-8a85a503de04)

```text
Bij de beoordeling van het feit of de eigenaar al dan niet op de hoogte was of op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving, vermeld in artikel 12, § 2, 3°, en artikel 23, § 2, 3°, van het Bodemdecreet, wordt in het bijzonder rekening gehouden met de volgende elementen :
1° het tijdstip van de verwerving;
2° vermeldingen of aanwijzingen in de aankoopakte;
3° de hoedanigheid van de eigenaar;
4° de ervaring of beroepskennis van de eigenaar;
5° de aard, de zintuiglijke waarneembaarheid of de algemene bekendheid van de bodemverontreiniging;
6° de aard van de inrichting die aanleiding heeft gegeven tot de bodemverontreiniging;
7° de toestand van en de voorkennis over de verontreinigde grond;
8° beschikbare documenten met betrekking tot de verontreinigde grond;
9° de verwerving van de verontreinigde risicogrond zonder oriënterend bodemonderzoek op grond van artikel 102, § 1, derde lid, van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-402347c1d482ed3b0251cdc7 (context by lk-f2ccf404-3331-4d71-bf3f-8a85a503de04)

```text
De persoon, vermeld in artikel 11 van het Bodemdecreet, bezorgt zijn gemotiveerd standpunt tot vrijstelling van de plicht als vermeld in artikel 12 van het Bodemdecreet aan de OVAM. Hij doet dat, op straffe van niet-ontvankelijkheid, binnen een termijn van negentig dagen na ontvangst van de brief van de OVAM waarin hem wordt gewezen op zijn zelfstandige verplichting om een beschrijvend bodemonderzoek uit te voeren of om tot bodemsanering over te gaan.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of de persoon, vermeld in artikel 11 van het Bodemdecreet, voldoet aan de vrijstellingsvoorwaarden, vermeld in artikel 12, § 1 of § 2, van het Bodemdecreet, of dat de afwijking, vermeld in artikel 12, § 3, van het Bodemdecreet, van toepassing is. De OVAM stelt die persoon in kennis van haar beslissing binnen een termijn van zestig dagen na ontvangst van het gemotiveerd standpunt.
```

### flemish-soil-decree-2006 p-c5803b5221c7ce3804a8e1e8 (context by lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25)

```text
§3. Met behoud van de toepassing van artikel 110 zijn bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging.
```

### flemish-soil-decree-2006 p-aaa729f70ffdbec0071a2e19 (cited by lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25)

```text
§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd.
```

### flemish-soil-decree-2006 p-0ebf46cecadaf3691d40b3e8 (context by lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25)

```text
§ 2. De overdrager of de gemandateerde of de verwerver of de persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren, meldt aan de OVAM zijn bedoeling om de versnelde overdrachtsprocedure toe te passen.
Zij voegen bij deze melding de volgende documenten :
1° het verslag van oriënterend en beschrijvend bodemonderzoek of het verslag van beschrijvend bodemonderzoek, voor zover de OVAM daarvan nog niet in het bezit is;
2° een kostenraming van de bodemsanering en de eventuele nazorg, opgemaakt door een bodemsa-neringsdeskundige;
3° ...
```

### flemish-soil-decree-2006 p-afbbbca6a379b2bcccfa9445 (context by lk-fea057ef-38ce-496b-a0c0-cc80d62e9a58)

```text
§ 6. Artikel 105, § 3, en artikel 110, § 3, zijn van overeenkomstige toepassing op de vrijstelling van de saneringsplicht in de procedure van versnelde overdracht.
```


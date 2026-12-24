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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 7de7ec7f20181b67ac0567fa2059c383dc02f5fe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.0,
  "detail": "run by the remote factory executor at 7de7ec7f20181b67ac0567fa2059c383dc02f5fe"
 }
]
```

## lk-5cb88882-2df7-42b3-8e1d-ce7047ed7bcc

- inputSha256: `a72cb25f272cc11f646deee6540c29eba9485a88a5baa2932554351ff9edd6b7`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-e032c4aef3e1b9ef8840276a (context), flemish-soil-decree-2006/p-838e7792a7b6dce379f67010 (cited), flemish-soil-decree-2006/p-ef0051f0d7b850823cc265a5 (context), flemish-soil-decree-2006/p-46c98ec1337abdfae22706c7 (cited), flemish-soil-decree-2006/p-10863f37cfd27c2962b447d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5cb88882-2df7-42b3-8e1d-ce7047ed7bcc","kind":"obligation","title":"OVAM access order for soil investigation or remediation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-838e7792a7b6dce379f67010","versionId":"1083151","versionStart":"2008-06-01","quote":"§ 1. De OVAM is bevoegd om de eigenaars en de gebruikers van gronden waar een oriënterend bodemonderzoek, site-onderzoek, beschrijvend bodemonderzoek, waterbodemonderzoek, bodemsanering of de andere maatregelen, vermeld in hoofdstuk VI van titel III, moeten worden uitgevoerd, het bevel te geven om de door de OVAM aangewezen personen op deze gronden toe te laten zodat ze ter plaatse de nodige verrichtingen kunnen doen. Bij de uitvoering van hun opdracht kunnen de personeelsleden van de OVAM de bijstand van de lokale en federale politie vorderen."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-46c98ec1337abdfae22706c7","versionId":"1083151","versionStart":"2008-06-01","quote":"kunnen de door OVAM aangewezen personeelsleden en de bodemsaneringsdeskundigen of de personen die onder hun leiding of toezicht staan, delen of aanhorigheden van woonge-legenheden betreden mits voorafgaande schriftelijke machtiging door de voorzitter van de rechtbank van eerste aanleg."}],"actor":{"text":"Owners and users of land subject to specified investigations, remediation or measures","evidenceIds":["e1"]},"action":{"text":"When OVAM issues an access order under art. 171 §1, admit the persons designated by OVAM to the land so that they can perform the necessary operations.","evidenceIds":["e1"]},"conditions":[{"text":"The addressee is an owner or user of land where a preliminary, site, descriptive or water-bottom investigation, remediation, or other Title III Chapter VI measures must be carried out, and OVAM has issued the order.","evidenceIds":["e1"]}],"exceptions":[{"text":"Entry into parts or appurtenances of dwellings under §3 by designated staff, soil-remediation experts or people under their direction or supervision requires prior written authorization by the president of the court of first instance.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 171. (Codex version 1083151; publisher start 2008-06-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","2026-12-14 targeted correction: distinguishes OVAM's discretionary power from the addressee's conditional access duty. Not a general right to enter homes or a duty for every construction contractor. Separate consequences for non-compliance under arts. 156–157 and 172 require their own linked assessment."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 171, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-638cdfd5-38c0-48f0-b926-6177de8d51e8

- inputSha256: `923cea5fc84181b9ded402c27a76cfa2332a1357aa0496df780d500d7af1f94a`
- dependencyDigests: `{"lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717": "d2e9a285de4a52df63e2c951fc354a0ce710c12f4c3e863c1cd5793a22dbdcd8", "lk-f6406e26-57ed-4de7-9fb6-701c9707a02f": "532bb217d3a9cc4a9cb2ca3ba7f6472e3ca5197c4ec45ff4590fb70e29b7386f"}`
- passages: flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (cited), flemish-soil-decree-2006/p-78dea8af94d7194f806eee93 (context), flemish-soil-decree-2006/p-3f70e56047fefa3b9914aa1d (context), flemish-soil-decree-2006/p-12851653f73f807507d24bea (cited), flemish-soil-decree-2006/p-4861674f5752aac13d119f17 (context), flemish-soil-decree-2006/p-d6859018a23a37f58f2e6b49 (context), flemish-soil-decree-2006/p-274a0d517be488b80925f489 (cited), flemish-soil-decree-2006/p-a7dfa620d8ce06db27a9f853 (cited), flemish-soil-decree-2006/p-b90ecb9ce532f1fb744acb67 (context), flemish-soil-decree-2006/p-c131c6ea2ae4af0d11c30f14 (cited), flemish-soil-decree-2006/p-78c424dada467c41a117b496 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-638cdfd5-38c0-48f0-b926-6177de8d51e8","kind":"obligation","title":"Soil Decree art. 11, first paragraph, 3° (current version from 1 April 2018; the future version, commencement unknown, keeps this wording): where there is neither operator nor user, or both were exempted under art. 12, § 1, the duty to carry out the descriptive soil investigation and soil remediation of new soil contamination rests on the owner of the land where the contamination arose; where both are exempted for part of the contamination, the owner's duty covers that part","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"De verplichting om in de gevallen, vermeld in artikel 9, met betrekking tot de verontreinigde gronden een beschrijvend bodemonderzoek en bodemsanering uit te voeren, rust op de volgende personen :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker werden vrijgesteld van de verplichting op grond van artikel 12, § 1 : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-12851653f73f807507d24bea","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;\n3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-274a0d517be488b80925f489","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 2. Als er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, wordt onverwijld een beschrijvend bodemonderzoek uitgevoerd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-a7dfa620d8ce06db27a9f853","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 3. Als het beschrijvend bodemonderzoek aantoont dat de bodemsaneringsnormen overschreden zijn, wordt onverwijld overgegaan tot bodemsanering."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-c131c6ea2ae4af0d11c30f14","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 5. De bepalingen van § 2 en § 4 zijn niet van toepassing op schadegevallen die conform de bepalingen van artikel 74 tot en met 82 worden behandeld."}],"actor":{"text":"The owner (eigenaar) of the land where the soil contamination arose.","evidenceIds":["e2"]},"action":{"text":"Bears the duty to carry out the descriptive soil investigation and soil remediation of the contaminated land in the cases of art. 9.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only where there is neither an operator nor a user, or where the operator and the user were exempted from the duty under art. 12, § 1.","evidenceIds":["e2"]},{"text":"Where the operator and the user are exempted for part of the contamination, the owner's duty rests on that part.","evidenceIds":["e2"]},{"text":"Only in the cases of art. 9.","evidenceIds":["e1","e4","e5"]}],"exceptions":[{"text":"The owner is itself exempt where OVAM finds that it cumulatively did not cause the contamination, that the contamination arose before it became owner, and that it did not know and ought not to have known of it when it became owner (art. 12, § 2; separate record), subject to art. 12, § 3.","evidenceIds":["e3"]},{"text":"Art. 9, §§ 2 and 4 do not apply to damage cases handled under arts. 74 to 82.","evidenceIds":["e6"]}],"timing":[{"text":"Art. 9 requires the investigation and remediation without delay ('onverwijld').","evidenceIds":["e4","e5"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1329942) is dated from 1 April 2018 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429109) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the text of art. 11, first paragraph, 3° in the future version (version 1429109, passage p-b922d947a552bccd23824377, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1329942) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","Construction relevance: a construction company or developer that owns land in Flanders (a yard, a building plot) can be the owner under 3° when no operator or user bears the duty.","Negative scenario: where a user (for example a tenant holding a lease on the land) exists and has not been exempted under art. 12, § 1, the duty rests on the user under 2° and not on the owner.","Exceptions checked in arts. 9, 12, 13-18, 27, 105, 110 and 132 of the archived text; the transfer exemptions of arts. 105 and 110 were not recorded here.","Not covered here: the separate cost liability of whoever caused the contamination (art. 16; for historical contamination art. 25), the remediation duty's financing rules (arts. 13-15) and the separate investigation duties on the transfer of land (arts. 101 ff., with exemptions in arts. 105 and 110).","LR5 improvement 2026-12-11: art. 11, 3° literally names two cases: no operator and no user, or both operator and user exempted under art. 12, § 1. The mixed case (no operator and an exempted user, or an exempted operator and no user) is not spelled out. Whether the owner then bears the duty is an interpretation the archived text does not settle; it is unknown, not a negative result, and must not be read as 'not the owner'.","LR5 improvement 2026-12-11: added DEPENDS_ON edges to the operator exemption (lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717) and the user exemption (lk-f6406e26-57ed-4de7-9fb6-701c9707a02f), both named in 3°.","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717","evidenceIds":["e2"],"note":"Art. 11, 3° applies 'als de exploitant en gebruiker werden vrijgesteld van de verplichting op grond van artikel 12, § 1'; the operator exemption is recorded in the target."},{"type":"DEPENDS_ON","target":"lk-f6406e26-57ed-4de7-9fb6-701c9707a02f","evidenceIds":["e2"],"note":"Art. 11, 3° also requires the user's exemption under art. 12, § 1, which applies to the user through its third paragraph, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-23","evidenceIds":["e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 9, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6475a303-f2db-416e-9f2a-b31601655d25

- inputSha256: `6711936888061bc1975fd597279acedf9305f66a17a65188e62e7d6892d93250`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-6b82063272e8429464dca946 (context), flemish-soil-decree-2006/p-1cc6f670adecf049a59f2ce5 (cited), flemish-soil-decree-2006/p-92dd74a43c0e9dfe587778da (cited), flemish-soil-decree-2006/p-cfc966c107c479403edefab8 (context), flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (context), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (cited), flemish-soil-decree-2006/p-a31db5d01b7746f20ac2ad78 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6475a303-f2db-416e-9f2a-b31601655d25","kind":"obligation","title":"Risk land transfer preliminary soil investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-1cc6f670adecf049a59f2ce5","versionId":"1451112","versionStart":"2022-07-18","quote":"§ 1. Risicogronden kunnen slechts overgedragen worden als er vooraf een orienterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-1cc6f670adecf049a59f2ce5","versionId":"1451112","versionStart":"2022-07-18","quote":"In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek. Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-1cc6f670adecf049a59f2ce5","versionId":"1451112","versionStart":"2022-07-18","quote":"De eigenaar van de risicogrond die een vrijstelling van de bodemonderzoeksplicht, vermeld in artikel 31, § 1, heeft verkregen, is van rechtswege vrijgesteld van de onderzoeksplicht, vermeld in het eerste lid en artikel 29, als sedert de vrijstellingsbeslissing op de risicogrond geen risico-inrichtingen zijn geëxploiteerd."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-92dd74a43c0e9dfe587778da","versionId":"1451112","versionStart":"2022-07-18","quote":"§ 2. Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-743fb1bd6d5a1f144d8aee4c","versionId":"1510478","versionStart":"2024-07-20","quote":"In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan."}],"actor":{"text":"Person designated by Soil Decree Article 29 or 30, as applicable","evidenceIds":["e4"]},"action":{"text":"Ensure an exploratory soil investigation is conducted and the report delivered to OVAM; the investigation is initiated and paid for by the person designated in Article 29 or 30.","evidenceIds":["e1","e4"]},"conditions":[{"text":"A transfer of risk land is planned.","evidenceIds":["e1"]}],"exceptions":[{"text":"For a private unit within the specified co-ownership regimes, apply Article 30; if it requires no investigation, Articles 104–115 do not apply to that transfer.","evidenceIds":["e2"]},{"text":"An owner with an Article 31 paragraph 1 exemption is exempt by operation of law if no risk installations have been operated on the risk land since the exemption decision.","evidenceIds":["e3"]},{"text":"Municipal mergers under Article 102bis may defer the preceding requirements under Articles 102–115; subsequent obligations remain.","evidenceIds":["e5"]}],"timing":[{"text":"Unless an applicable exemption or derogation applies, complete investigation and submit the report before transfer.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 102. (Codex version 1451112; publisher start 2022-07-18T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","Determine the exact responsible person under Articles 29 and 30 and check VLAREBO implementing provisions, including when a previous investigation remains usable. Article 102bis subsequent obligations and other special regimes require separate checking."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 102bis, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-69294932-5eaf-4ad2-b546-d8161edcc3d7

- inputSha256: `3ba27c2cec110ecda08064cb2b8084ea5d65e1b8fcf4c2a6765e4cf565caa0a3`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-e033ae280449003aa490cc21 (context), flemish-soil-decree-2006/p-00f837685556155237967b0f (cited), flemish-soil-decree-2006/p-aeb9447882a808f53b660a05 (context), flemish-soil-decree-2006/p-4fdadd023277946bea214c77 (context), flemish-soil-decree-2006/p-d02055c93e3680c213b808b5 (cited), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (cited), flemish-vlarebo-2007/p-3bee78df6ed9bf8b52ad72cb (context), flemish-vlarebo-2007/p-987cf6eaa684f45738283d65 (cited), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-69294932-5eaf-4ad2-b546-d8161edcc3d7","kind":"obligation","title":"Risk installation closure notification documents","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-00f837685556155237967b0f","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"§ 3. De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in § 1. Op straffe van niet-ontvankelijkheid wordt uiterlijk op de datum van de melding aan de OVAM een verslag van het oriënterende bodemonderzoek of, in voorkomend geval, een verslag van het oriënterende en het beschrijvende bodemonderzoek bezorgd. De melding moet, op straffe van niet-ontvankelijkheid, gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-d02055c93e3680c213b808b5","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"§ 1. Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-987cf6eaa684f45738283d65","versionId":"1356526","versionStart":"2019-04-01","quote":"De melding van sluiting van een risico-inrichting, vermeld in artikel 122, § 3, van het Bodemdecreet, moet bij brief worden gericht aan de OVAM."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-987cf6eaa684f45738283d65","versionId":"1356526","versionStart":"2019-04-01","quote":"1° de gegevens van de exploitant;\n2° de gegevens van de persoon die de melding doet;\n3° de identificatie van de grond waar de risico-inrichting gevestigd was;\n4° de verwijzing naar het verslag van het laatst uitgevoerde oriënterend bodemonderzoek of oriënterend en beschrijvend bodemonderzoek;\n5° de datum van de sluiting of voorgenomen sluiting van de risico-inrichting;\n6° gegevens op basis waarvan kan worden bepaald of krachtens het Bodemdecreet voor de sluiting van de risico-inrichting geen nieuw oriënterend bodemonderzoek moet worden uitgevoerd;\n7° het bewijs van lastgeving als de exploitant niet de melding doet."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-a237270a7b9f6297d0ff84d7","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt."}],"actor":{"text":"Operator closing risk installation","evidenceIds":["e1"]},"action":{"text":"Notify OVAM of the closure of a risk installation using a fully completed, dated and signed closure form; provide the preliminary or applicable combined preliminary and descriptive investigation report at the latest on the notification date, on pain of inadmissibility.","evidenceIds":["e1","e4"]},"conditions":[{"text":"VLAREBO art. 151 specifies a letter addressed to OVAM; the ministerial form must at least collect operator and notifier details, land identification, the latest report reference, closure or intended closure date, information determining whether a new study is required, and proof of mandate if someone other than the operator notifies.","evidenceIds":["e4","e5"]},{"text":"A digital procedure is possible only under the conditions determined by the Flemish Government pursuant to art. 4 §2; the archived provisions alone do not establish which channel is currently authorized for this notification.","evidenceIds":["e6"]}],"timing":[{"text":"Notify within 90 days after closure, as §3 incorporates the §1 period.","evidenceIds":["e1","e2"]},{"text":"The period ends at midnight on its last day, extended to the next working day if the last day is a Saturday, Sunday or statutory public holiday.","evidenceIds":["e3"]},{"text":"Deliver the applicable investigation report no later than the date of notification.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 122. (Codex version 1319827; publisher start 2017-07-17T00:00:00, end 2999-12-31T00:00:00). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","2026-12-14 targeted correction: closure notification is distinct from the §1 study obligation, the §4 subsequent summons and the §5 remediation exemption. No unconditional new-study requirement is asserted; art. 151 expressly anticipates cases where a new investigation is unnecessary. The exact study-reuse route is not adjudicated here. Art. 4 §2 permits digital procedures specified by the Flemish Government; the currently applicable digital implementation and current ministerial form have not been independently established (e6). The letter wording is not an assertion that all electronic channels are prohibited."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 4, Art. 151, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-69ea22ff-f212-41b0-9474-57b4fab7af36

- inputSha256: `9c34b4e7e549046149d01ba2f3824ef7413a9c9c3c9c2b23d0d5270514d32d87`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-11c05d700f7ac597955bb054 (context), flemish-soil-decree-2006/p-872cf3769468a34dd4deb6a1 (cited), flemish-soil-decree-2006/p-826913472e6f9978d714cb7c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-69ea22ff-f212-41b0-9474-57b4fab7af36","kind":"exception","title":"Waterbed remediation five-metre strip exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-872cf3769468a34dd4deb6a1","versionId":"1248664","versionStart":"2016-02-01","quote":"De bepalingen van hoofdstuk V en hoofdstuk VI zijn van overeenkomstige toepassing op de bodemsanering van waterbodems, met uitzondering van de bepalingen vastgesteld krachtens artikelen 48, 51, 58, § 2, en 66, voor zover de saneringswerken plaatsvinden binnen een strook vanaf de bovenste rand van het talud van het oppervlaktewaterlichaam tot vijf meter landinwaarts."}],"actor":{"text":"Person assessing remediation regime for waterbeds","evidenceIds":["e1"]},"action":{"text":"Chapters V and VI apply correspondingly except provisions under specified articles for works within the strip from upper bank edge to five metres inland.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 135. (Codex version 1248664; publisher start 2016-02-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 135, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-70c000e7-6727-4f6f-968e-948fd56dbe03

- inputSha256: `0b12cb702b8183756bd787eecf1f02257f916c7a842b746cad5f5d7ad37baa66`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-f2ea9e77462a2832e051d214 (context), flemish-soil-decree-2006/p-a972ab9258959726d2fe08a8 (cited), flemish-soil-decree-2006/p-e032c4aef3e1b9ef8840276a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-70c000e7-6727-4f6f-968e-948fd56dbe03","kind":"financial","title":"Public authority soil-protection subsidy enabling provision","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-a972ab9258959726d2fe08a8","versionId":"1083148","versionStart":"2008-06-01","quote":"De Vlaamse Regering stelt de nadere regelen vast waarbinnen een administratieve overheid aanspraak kan maken op een subsidie ten behoeve van de uitvoering van maatregelen ter bescherming van de bodem. De Vlaamse Regering bepaalt de voorwaarden waaraan de door de administratieve overheid uit te voeren maatregelen moeten beantwoorden om te kunnen worden gesubsidieerd, stelt de nadere procedureregelen inzake de toekenning van de subsidies vast, en bepaalt de tussenkomst van het Vlaamse Gewest in de kostprijs van de bedoelde maatregelen."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-a972ab9258959726d2fe08a8","versionId":"1083148","versionStart":"2008-06-01","quote":"De subsidies worden toegekend binnen de perken van de daartoe voorziene kredieten op de begroting van het Vlaamse Gewest."}],"actor":{"text":"Flemish Government and administrative authority","evidenceIds":["e1","e2"]},"action":{"text":"Government sets eligible measures, procedure and regional contribution; awards subject to budget credits.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 168. (Codex version 1083148; publisher start 2008-06-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 168, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06

- inputSha256: `6ea52e5cf7225d4d1bbf7a95d49ad02f95ee0705cbfed325bce61929f0074127`
- dependencyDigests: `{"lk-3822e406-7c93-48de-b95e-4255060ffcd3": "4148d33401b5286d20e7bf42126b608142aa130699b1ab320739e55e78d35d89"}`
- passages: flemish-soil-decree-2006/p-d39862839ecea9f602fc9987 (context), flemish-soil-decree-2006/p-9d20fa8782c8bd5c6a173584 (cited), flemish-soil-decree-2006/p-bcb362d4612071d6ae150623 (context), flemish-soil-decree-2006/p-947cea77898d49958aee24c6 (context), flemish-soil-decree-2006/p-79fe547ed71c75817acf51e2 (cited), flemish-soil-decree-2006/p-60d959765e9fd812090cc1a8 (context), flemish-soil-decree-2006/p-f5d0c1bcb437888ef9852571 (context), flemish-soil-decree-2006/p-e354834b6aef262b42c395a0 (cited), flemish-soil-decree-2006/p-4b3e197738f65128461ebd22 (context), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-ee692fe745af6021a41f48ef (cited), flemish-soil-decree-2006/p-77e160a1c0cd4549bcb8e9b6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06","kind":"deadline","title":"Soil Decree art. 27, § 1, last sentence, with arts. 153 and 154, § 1 (current versions; not in the archived future versions, commencement unknown): any interested party may lodge a non-suspensive appeal with the Flemish Government against OVAM's decision on the split of mixed soil contamination, by registered letter or delivery against receipt within thirty days after notification of the decision and with a copy of it, on pain of inadmissibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-9d20fa8782c8bd5c6a173584","versionId":"1248593","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"Alle belanghebbenden kunnen tegen die beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-79fe547ed71c75817acf51e2","versionId":"1124492","versionStart":"2009-02-14","versionEnd":"2999-12-31","quote":"Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :"},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan."}],"actor":{"text":"Any interested party (alle belanghebbenden), for example the owner, user or operator of the land concerned.","evidenceIds":["e1","e2"]},"action":{"text":"May lodge an appeal with the Flemish Government against OVAM's decision on the split of mixed soil contamination (art. 27, § 1), in accordance with arts. 153 to 155.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The appeal is lodged by registered letter or delivered against a receipt, and a copy of the contested decision is attached, each on pain of inadmissibility.","evidenceIds":["e3","e4"]},{"text":"Other documents the Flemish Government prescribes must also be attached, on pain of inadmissibility; whether such rules exist was not read and is unknown.","evidenceIds":["e5"]},{"text":"The appeal is non-suspensive ('niet-schorsend').","evidenceIds":["e2"]},{"text":"Reading, not a confirmed qualification: the split decision is not one on designating the liable person or on exemption, for which art. 155, § 1 provides a full appeal, so the Government's review is read as limited to manifest unreasonableness (art. 155, § 1, second paragraph).","evidenceIds":["e8"]}],"timing":[{"text":"Within thirty days after notification of OVAM's decision, on pain of inadmissibility (art. 154, § 1, version from 20 August 2026).","evidenceIds":["e3"]},{"text":"The start day of the term follows art. 4, § 1 (depending on the mode of notification), and the term expires at midnight of its last day, or on the next working day if that day is a Saturday, Sunday or legal holiday.","evidenceIds":["e6","e7"]}],"limitations":["Review intensity: art. 155, § 1 makes the appeal a full appeal only for OVAM decisions on designating the liable person or on exemption; a decision on the split is not named there, so the review read here is the marginal review of the second paragraph (manifest unreasonableness). This is a reading of the text, not a confirmed qualification.","Versions: art. 27 Codex version 1248593 (from 1 January 2015), art. 153 version 1124492 (from 14 February 2009), arts. 154 and 155 versions 1548629 and 1548630 (from 20 August 2026), all with publisher end 2999-12-31, and art. 4 version 1329939 (from 1 April 2019). Earlier versions of arts. 154 and 155 are not archived; for a decision notified before 20 August 2026 the applicable form and term are unverified. Archived future version of art. 27 (Codex 1429113, publisher start 3000-01-01, commencement to be determined by the Flemish Government): its § 1 keeps the expert's split and OVAM's decision word for word but no longer contains the appeal sentence; arts. 153 to 155 also have future versions (Codex 1429133-1429135) whose text is only '...'. Their commencement is unknown; they are not presented as law in force, and until commencement the current text applies. What review route, if any, replaces this appeal once the future versions take effect is not archived and is unknown.","The split itself and OVAM's decision are stated in lk-3822e406-7c93-48de-b95e-4255060ffcd3; the detailed computation of the term under art. 4, § 1 for each mode of notification is set out in lk-1a606400-0e54-43f3-9350-d2153a74d1aa for the parallel art. 11 appeal.","Construction relevance: a construction company that owns, uses or operates the land concerned may be an interested party.","LR5 improvement 2026-12-16: split from the compound record lk-2343e65a-b31d-4681-ba68-d53355eeef30, which blind Opus initial reviews run-lr5-opus-w17-77f3-a and -b (package lp-77f381bf5224164c7432b2e9) found to join the expert's split and OVAM's decision with the interested parties' right of appeal, a rule with another actor that the archived future version of art. 27 removes independently. Quotations re-checked against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2343e65a-b31d-4681-ba68-d53355eeef30","evidenceIds":["e1"],"note":"Atomic successor: the interested parties' appeal against OVAM's decision on the split (art. 27, § 1, last sentence, with arts. 153 to 155)."},{"type":"DEPENDS_ON","target":"lk-3822e406-7c93-48de-b95e-4255060ffcd3","evidenceIds":["e1"],"note":"The appeal lies against OVAM's decision on the split stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e3","e4","e5","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 154, Art. 155, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-72091937-3ef4-45f1-9fcf-0bc16e583df8

- inputSha256: `69c9efb55a9ecae65f43b33623a284ba7c05cf18b702e095a45dc204c15216e4`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (context), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (cited), flemish-soil-decree-2006/p-6b82063272e8429464dca946 (context), flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72091937-3ef4-45f1-9fcf-0bc16e583df8","kind":"exception","title":"Co-ownership private unit transfer soil investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-7c94da8cc001eb7a90ac2eec","versionId":"1451110","versionStart":"2022-07-18","quote":"In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd:"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-7c94da8cc001eb7a90ac2eec","versionId":"1451110","versionStart":"2022-07-18","quote":"1° in dat privatieve deel is of was een risico-inrichting gevestigd;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-7c94da8cc001eb7a90ac2eec","versionId":"1451110","versionStart":"2022-07-18","quote":"2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-7c94da8cc001eb7a90ac2eec","versionId":"1451110","versionStart":"2022-07-18","quote":"Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of desgevallend de gemandateerde."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;\n2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"In de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :\na) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;\nb) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;\n2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;\n3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;\n4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024."}],"actor":{"text":"Transferor or authorized representative of a covered private unit","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"For a covered transfer, the preliminary investigation obligation under art. 30 arises only when either specified risk-installation trigger applies; the transferor or where applicable the mandated representative initiates and pays for the investigation. Determine separately whether a new investigation is required.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Transfer of a private part of an immovable good subject to compulsory co-ownership under Civil Code art. 3.84 or covered by arts. 3.78–3.83.","evidenceIds":["e1"]},{"text":"A risk installation is or was located in the private unit, OR is or was located in common parts and exclusively intended for that private unit.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Under VLAREBO art. 64 §1, no new preliminary study is required if no risk installation was established on the land to be investigated since the most recent report was signed, or if one was established but that signing was less than one year before transfer; the overrides below must also be checked.","evidenceIds":["e5"]},{"text":"A new study is nevertheless required for spatial-description mismatch unless the land is wholly within the previously studied area or consists of studied land plus land with no present or former risk installation; changed planning destination with a lower remediation standard; a damage incident after the report was signed; or a risk installation referred to in art. 21 first paragraph 3° before the most recent report, unless that study dates after 12 February 2024.","evidenceIds":["e6"]}],"limitations":["Draft reading of archived Article 30. (Codex version 1451110; publisher start 2022-07-18T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","2026-12-14 targeted correction: art. 30 determines whether the transfer investigation requirement applies; VLAREBO art. 64 §1 separately determines whether an existing study suffices. Other soil certificate, transfer, investigation and remediation duties are not waived by this provision. Civil Code category applicability and the detailed VLAREBO art. 21 risk classification need case-specific verification."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 64, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-77a36117-0d2f-419c-a52a-656cd544325f

- inputSha256: `a91e097d54883d792070046ee1b835b3fdd049b1d7629b403af8b801bd69693d`
- dependencyDigests: `{"lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717": "d2e9a285de4a52df63e2c951fc354a0ce710c12f4c3e863c1cd5793a22dbdcd8", "lk-f2ccf404-3331-4d71-bf3f-8a85a503de04": "121e97a82e26ba34b2d15f8d13afe127dc360006dc2672533228e87933939cf3", "lk-f6406e26-57ed-4de7-9fb6-701c9707a02f": "532bb217d3a9cc4a9cb2ca3ba7f6472e3ca5197c4ec45ff4590fb70e29b7386f"}`
- passages: flemish-soil-decree-2006/p-12851653f73f807507d24bea (cited), flemish-soil-decree-2006/p-4861674f5752aac13d119f17 (cited), flemish-soil-decree-2006/p-a2be85c2c69ac81a0705d1c5 (context), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-soil-decree-2006/p-e287476522d8097d5552494e (cited), flemish-soil-decree-2006/p-5c46604dca28804611dffb53 (context), flemish-soil-decree-2006/p-1f807c3873f43dc7b465a623 (context), flemish-soil-decree-2006/p-3f70e56047fefa3b9914aa1d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-77a36117-0d2f-419c-a52a-656cd544325f","kind":"exception","title":"Soil Decree art. 12, § 3 (current version from 1 January 2015; the future version, commencement unknown, keeps this wording): by derogation from the exemptions of art. 12, §§ 1 and 2, the person referred to in art. 11 is still obliged to carry out the descriptive soil investigation or soil remediation if OVAM shows that a legal predecessor (rechtsvoorganger: a legal person linked by legal succession, merger, split, contribution or transfer of a universality or branch of activity, or similar) caused the contamination or that it arose while a legal predecessor had the land in operation, use or ownership","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-4861674f5752aac13d119f17","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 11, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-e287476522d8097d5552494e","versionId":"1505113","versionStart":"2024-06-22","quote":"27° rechtsvoorganger : rechtspersoon die rechtstreeks of onrechtstreeks verbonden is met een andere rechtspersoon door wettelijke rechtsopvolging, via fusie, splitsing, met fusie of splitsing gelijkgestelde verrichtingen, inbreng of overdracht van een algemeenheid, inbreng of overdracht van een bedrijfstak, of enige gelijkaardige rechtsfiguur."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 1. De exploitant is niet verplicht om het beschrijvende bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-12851653f73f807507d24bea","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;\n3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd."}],"actor":{"text":"The person referred to in art. 11 (operator, user or owner liable to remediate) who would otherwise be exempt under art. 12, § 1 or § 2.","evidenceIds":["e1"]},"action":{"text":"Is nevertheless obliged to carry out the descriptive soil investigation or the soil remediation.","evidenceIds":["e1"]},"conditions":[{"text":"OVAM shows (aantoont) that a legal predecessor caused the soil contamination, or that the contamination arose during the period in which a legal predecessor had the land in operation, use or ownership.","evidenceIds":["e1"]},{"text":"'Rechtsvoorganger' means a legal person directly or indirectly linked to another legal person by legal succession, through merger, split, operations treated as merger or split, contribution or transfer of a universality or a branch of activity, or any similar legal form.","evidenceIds":["e2"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1248586) is dated from 1 January 2015 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429110) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the text of art. 12, § 3 in the future version (version 1429110, passage p-dcc5634e87353ca68ec8ae67, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1248586) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).","The art. 2, 27° definition is quoted from the version from 22 June 2024 (Codex 1505113); its further sentence on former water managers of unnavigable watercourses is not relevant here and not quoted.","Construction relevance: a company that took over a yard through a merger, split or transfer of a branch of activity cannot rely on the art. 12 exemption for contamination its predecessor caused or that arose during the predecessor's period, if OVAM shows this.","Negative scenario: an owner that bought the land from an unrelated seller is not linked to that seller as 'rechtsvoorganger' under art. 2, 27° (which covers legal-person succession links), so § 3 does not apply on that ground; the burden is on OVAM to show the predecessor link.","Exceptions checked in art. 12 and arts. 105 and 110: none found to § 3 itself.","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717","evidenceIds":["e1","e3"],"note":"§ 3 applies 'in afwijking van de bepalingen van § 1'."},{"type":"EXCEPTION_TO","target":"lk-f6406e26-57ed-4de7-9fb6-701c9707a02f","evidenceIds":["e1","e3"],"note":"§ 3 applies 'in afwijking van de bepalingen van § 1', which covers the user through § 1, third paragraph."},{"type":"EXCEPTION_TO","target":"lk-f2ccf404-3331-4d71-bf3f-8a85a503de04","evidenceIds":["e1","e4"],"note":"§ 3 applies 'in afwijking van de bepalingen van ... § 2'."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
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

## lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3

- inputSha256: `3f27bd3a26acb2be57867e123fbe044c8dcc466250083610a7ef0cc8b16d9704`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (cited), flemish-soil-decree-2006/p-78dea8af94d7194f806eee93 (context), flemish-soil-decree-2006/p-d6859018a23a37f58f2e6b49 (context), flemish-soil-decree-2006/p-274a0d517be488b80925f489 (cited), flemish-soil-decree-2006/p-a7dfa620d8ce06db27a9f853 (cited), flemish-soil-decree-2006/p-b90ecb9ce532f1fb744acb67 (context), flemish-soil-decree-2006/p-c131c6ea2ae4af0d11c30f14 (cited), flemish-soil-decree-2006/p-78c424dada467c41a117b496 (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-soil-decree-2006/p-1f807c3873f43dc7b465a623 (context), flemish-soil-decree-2006/p-3f70e56047fefa3b9914aa1d (cited), flemish-soil-decree-2006/p-12851653f73f807507d24bea (context), flemish-soil-decree-2006/p-92dd74a43c0e9dfe587778da (context), flemish-soil-decree-2006/p-cfc966c107c479403edefab8 (cited), flemish-soil-decree-2006/p-d52ebd4676ffa99bbb35f11c (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3","kind":"obligation","title":"Soil Decree art. 11, first paragraph, 1° (current version from 1 April 2018; the future version, commencement unknown, keeps this wording): in the cases of art. 9, the duty to carry out the descriptive soil investigation and the soil remediation of contaminated land rests first on the operator (exploitant under DABM title V) of a permit- or notification-bound installation or activity established on the land where the soil contamination arose","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"De verplichting om in de gevallen, vermeld in artikel 9, met betrekking tot de verontreinigde gronden een beschrijvend bodemonderzoek en bodemsanering uit te voeren, rust op de volgende personen :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant, vermeld in titel V;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-274a0d517be488b80925f489","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 2. Als er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, wordt onverwijld een beschrijvend bodemonderzoek uitgevoerd."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-a7dfa620d8ce06db27a9f853","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 3. Als het beschrijvend bodemonderzoek aantoont dat de bodemsaneringsnormen overschreden zijn, wordt onverwijld overgegaan tot bodemsanering."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-c131c6ea2ae4af0d11c30f14","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 5. De bepalingen van § 2 en § 4 zijn niet van toepassing op schadegevallen die conform de bepalingen van artikel 74 tot en met 82 worden behandeld."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"11° grond waar de bodemverontreiniging tot stand kwam : grond waar een emissie plaatsvindt of heeft plaatsgevonden die rechtstreeks of onrechtstreeks de bodem heeft verontreinigd;"},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 1. De exploitant is niet verplicht om het beschrijvende bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;"},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-cfc966c107c479403edefab8","versionId":"1478420","versionStart":"2024-04-15","quote":"§ 1. Bodemsanering is er bij nieuwe bodemverontreiniging op gericht om de richtwaarden voor de bodemkwaliteit te realiseren."},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;"},{"id":"e11","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;"}],"actor":{"text":"The operator (exploitant, as referred to in title V of the decree of 5 April 1995 on general provisions on environmental policy, DABM) of an installation or activity that is subject to a permit or notification duty under that title and is established on the land where the soil contamination arose. Under the archived DABM (art. 5.1.1, 4° and 5°, version from 3 November 2026) the exploitant is the natural or legal person who operates a classified installation or for whose account it is operated, and operating includes starting and carrying out classified activities.","evidenceIds":["e2","e10","e11"]},"action":{"text":"Bears the duty to carry out a descriptive soil investigation (beschrijvend bodemonderzoek) and soil remediation (bodemsanering) with regard to the contaminated land.","evidenceIds":["e1"]},"conditions":[{"text":"Only in the cases referred to in art. 9: a descriptive soil investigation is carried out when there are clear indications that the soil contamination exceeds or threatens to exceed the soil remediation standards, and remediation follows when the investigation shows that those standards are exceeded.","evidenceIds":["e1","e3","e4"]},{"text":"The installation or activity must be established on the land where the contamination arose, defined as land where an emission takes or took place that directly or indirectly contaminated the soil.","evidenceIds":["e2","e6"]},{"text":"Art. 10, § 1 sets the remediation aim for new soil contamination (arisen after 28 October 1995); historical contamination is handled under art. 22 (separate records).","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"The operator is not obliged where OVAM, on the basis of the land's file or the operator's reasoned position, finds that it cumulatively did not cause the contamination itself and that the contamination arose before it became operator on the land (art. 12, § 1; separate record), subject to art. 12, § 3.","evidenceIds":["e7"]},{"text":"Art. 9, §§ 2 and 4 do not apply to damage cases (schadegevallen) handled under arts. 74 to 82; how this affects the art. 11 duty in such a case was not determined.","evidenceIds":["e5"]}],"timing":[{"text":"Art. 9 requires the investigation and the remediation 'onverwijld' (without delay); OVAM may set a term under art. 11, second paragraph (separate record).","evidenceIds":["e3","e4"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1329942) is dated from 1 April 2018 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429109) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the text of art. 11, first paragraph in the future version (version 1429109, passage p-b922d947a552bccd23824377, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1329942) quoted here; the future version keeps the first paragraph word for word. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","Construction relevance and its limit: a construction or field-service company is concerned most clearly where it operates a permit- or notification-bound installation or activity on its own yard or depot, holds a lease or other real or personal right on land, or owns land. A contractor that itself carries out a permit- or notification-bound classified installation or activity on a client's land may be its operator (see the DABM line below; whether it is 'gevestigd' there is unknown). Whether a contractor that only carries out works on a client's land is a 'gebruiker' (art. 2, 17°) is not settled by the archived text and is treated as unknown.","Negative scenario: on land where no permit- or notification-bound installation or activity is established, there is no operator under 1°, and the duty passes to the user (2°) or owner (3°) of the land (separate records). Contamination established to have arisen before 29 October 1995 is historical and falls under arts. 19-23, not art. 11.","Exceptions checked in arts. 9, 12, 13-18, 27, 105, 110 and 132 of the archived text: besides art. 9, § 5 and art. 12, § 1 (with § 3), the transfer rules of arts. 105 and 110 set separate exemptions for transferors, not recorded here.","Not covered here: the separate cost liability of whoever caused the contamination (art. 16; for historical contamination art. 25), the remediation duty's financing rules (arts. 13-15) and the separate investigation duties on the transfer of land (arts. 101 ff., with exemptions in arts. 105 and 110).","LR5 improvement 2026-12-11: the DABM definition was read in the archive (flemish-dabm-decree-1995, art. 5.1.1, passage p-a3b8677900575155d26288ba; only the version from 3 November 2026 is archived, so whether earlier versions read the same is unverified). In title V the exploitant is the natural or legal person who operates a classified installation or for whose account it is operated (4°), and 'exploiteren' includes starting and carrying out classified activities (5°); temporary installations and activities linked to a construction site (at most one year) are those the Flemish Government designates (11°). So a contractor that itself carries out a permit- or notification-bound classified installation or activity on a client's land may be its operator, not only a possible user. Which of a contractor's site activities are classified (the classification list, indelingslijst, was not read) and whether a temporary site installation or activity is 'gevestigd' on the land where the contamination arose within the meaning of this provision are not settled by the archived text and remain unknown.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.1.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395

- inputSha256: `c68628b4240c1a2438c82dc87e2cad09ff9ec5023d533d101501288ed037b88b`
- dependencyDigests: `{"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502": "51322e9f0455c17b5e363ec7193ea805b28d00125a19f1977f47921af94c13ac"}`
- passages: flemish-soil-decree-2006/p-2d8c64e199667b75fc2b93c9 (cited), flemish-soil-decree-2006/p-46c7dcb6c51ce0a8740627f6 (cited), flemish-soil-decree-2006/p-56ac02be5f2ddfd7f989d7f0 (cited), flemish-soil-decree-2006/p-0a65ed5a9624097630a8dc00 (context), flemish-soil-decree-2006/p-375d1fa3b9c06c13f44911e4 (cited), flemish-soil-decree-2006/p-c01d6016091cdbc09638f6c3 (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (cited), flemish-soil-decree-2006/p-e287476522d8097d5552494e (context), flemish-soil-decree-2006/p-9d20fa8782c8bd5c6a173584 (context), flemish-soil-decree-2006/p-bcb362d4612071d6ae150623 (cited), flemish-soil-decree-2006/p-bacf8683910d5749eca62bf4 (context), flemish-soil-decree-2006/p-f02d650f177625ccc07565eb (context), flemish-soil-decree-2006/p-653956a194dfd0d17bd96fe9 (cited), flemish-soil-decree-2006/p-60b98cefc002b168be51130b (cited), flemish-soil-decree-2006/p-57b7c3e74700a3ce3dc6c76c (context), flemish-soil-decree-2006/p-c5803b5221c7ce3804a8e1e8 (context), flemish-soil-decree-2006/p-aaa729f70ffdbec0071a2e19 (cited), flemish-soil-decree-2006/p-0ebf46cecadaf3691d40b3e8 (context), flemish-soil-decree-2006/p-6b82063272e8429464dca946 (context), flemish-soil-decree-2006/p-1cc6f670adecf049a59f2ce5 (cited), flemish-soil-decree-2006/p-92dd74a43c0e9dfe587778da (context), flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (context), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (cited), flemish-soil-decree-2006/p-a31db5d01b7746f20ac2ad78 (context), flemish-vlarebo-2007/p-3b651ae05f059a743c466d68 (context), flemish-vlarebo-2007/p-65e8bf9e35721e3e66d14632 (cited), flemish-vlarebo-2007/p-101096c59b3923db0f05d1e8 (context), flemish-soil-decree-2006/p-8881315440d742f4bfe95c7a (context), flemish-soil-decree-2006/p-d6a9228aef82a386affbb111 (cited), flemish-soil-decree-2006/p-6b8e210b7f4525e4e4c4908b (context), flemish-soil-decree-2006/p-079b58e863d442824e2833e5 (context), flemish-soil-decree-2006/p-b2a64a2f990014f0aa8d22d6 (cited), flemish-soil-decree-2006/p-4178dc85b1f1addb25eeefc2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395","kind":"prohibition","title":"Soil Decree art. 104, § 2 and § 4 (version from 22 June 2024): risk land on which OVAM finds the soil remediation standards exceeded by new soil contamination cannot be transferred until the transferor (or mandatary) has a full or limited soil remediation project with a conformity certificate, has undertaken towards OVAM to carry out the further remediation and any aftercare, and has provided financial security","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-46c7dcb6c51ce0a8740627f6","versionId":"1505131","versionStart":"2024-06-22","quote":"§ 2. Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek, het verslag van orienterend en beschrijvend bodemonderzoek of het grondeninformatieregister van oordeel is dat de bodemsaneringsnormen overschreden zijn, kan de overdracht niet plaatsvinden vooraleer de overdrager of desgevallend de gemandateerde :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-46c7dcb6c51ce0a8740627f6","versionId":"1505131","versionStart":"2024-06-22","quote":"1° een bodemsaneringsproject of een beperkt bodemsaneringsproject heeft opgesteld en hiervoor een conformiteitsattest werd afgeleverd;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-46c7dcb6c51ce0a8740627f6","versionId":"1505131","versionStart":"2024-06-22","quote":"2° jegens de OVAM de verbintenis heeft aangegaan de verdere bodemsanering en de eventuele nazorg uit te voeren;"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-46c7dcb6c51ce0a8740627f6","versionId":"1505131","versionStart":"2024-06-22","quote":"3° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van de verbintenis, vermeld in 2°."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-2d8c64e199667b75fc2b93c9","versionId":"1505131","versionStart":"2024-06-22","quote":"duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden"},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-56ac02be5f2ddfd7f989d7f0","versionId":"1505131","versionStart":"2024-06-22","quote":"§ 3. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan bodemsaneringsnormen kan worden getoetst, zijn de bepalingen van dit artikel van overeenkomstige toepassing als er een ernstige bodemverontreiniging aanwezig is."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-375d1fa3b9c06c13f44911e4","versionId":"1505131","versionStart":"2024-06-22","quote":"§4. Met behoud van de toepassing van artikel 105 zijn de bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;"},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"a) de overdracht onder levenden van het eigendomsrecht op een grond;"},{"id":"e11","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;"},{"id":"e12","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :"},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"d) de onteigening van gronden;"},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-bcb362d4612071d6ae150623","versionId":"1248593","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"Als op basis van de verdeling het grootste deel van de gemengde bodemverontreiniging na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor nieuwe bodemverontreiniging, van toepassing."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-653956a194dfd0d17bd96fe9","versionId":"1511877","versionStart":"2024-07-20","quote":"§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 104, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:"},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-60b98cefc002b168be51130b","versionId":"1511877","versionStart":"2024-07-20","quote":"§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de verplichtingen, vermeld in artikel 104, § 2, na te leven als de OVAM een van de volgende elementen aantoont :"},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-aaa729f70ffdbec0071a2e19","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-1cc6f670adecf049a59f2ce5","versionId":"1451112","versionStart":"2022-07-18","quote":"Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht."},{"id":"e19","sourceId":"flemish-soil-decree-2006","passageId":"p-743fb1bd6d5a1f144d8aee4c","versionId":"1510478","versionStart":"2024-07-20","quote":"kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-65e8bf9e35721e3e66d14632","versionId":"1106205","versionStart":"2008-06-01","quote":"kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld."},{"id":"e21","sourceId":"flemish-soil-decree-2006","passageId":"p-d6a9228aef82a386affbb111","versionId":"1368950","versionStart":"2019-04-07","quote":"In het kader van een overdracht van een risicogrond zijn de bepalingen van artikel 104 tot en met 115 niet van toepassing voor/op de bodemverontreiniging waarvoor het Fonds een aanvraag tot tussenkomst in het kader van titel III van het samenwerkingsakkoord van 25 juli 2018 ontvankelijk en volledig heeft verklaard."},{"id":"e22","sourceId":"flemish-soil-decree-2006","passageId":"p-b2a64a2f990014f0aa8d22d6","versionId":"1368941","versionStart":"2019-04-07","quote":"2° Fonds: de rechtspersoon die erkend is conform artikel 14 van het samenwerkingsakkoord van 25 juli 2018;"},{"id":"e23","sourceId":"flemish-soil-decree-2006","passageId":"p-b2a64a2f990014f0aa8d22d6","versionId":"1368941","versionStart":"2019-04-07","quote":"4° samenwerkingsakkoord van 25 juli 2018: het samenwerkingsakkoord van 25 juli 2018 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de uitvoering en financiering van de bodemsanering van tankstations en gasolietanks voor verwarmingsdoeleinden."},{"id":"e24","sourceId":"flemish-soil-decree-2006","passageId":"p-653956a194dfd0d17bd96fe9","versionId":"1511877","versionStart":"2024-07-20","quote":"1° de bodemverontreiniging is niet op de over te dragen grond tot stand gekomen;"},{"id":"e25","sourceId":"flemish-soil-decree-2006","passageId":"p-653956a194dfd0d17bd96fe9","versionId":"1511877","versionStart":"2024-07-20","quote":"2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, §1;"},{"id":"e26","sourceId":"flemish-soil-decree-2006","passageId":"p-653956a194dfd0d17bd96fe9","versionId":"1511877","versionStart":"2024-07-20","quote":"3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 2, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de eigenaar voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, § 1."}],"actor":{"text":"The transferor (overdrager) of risk land or, where applicable, its mandatary (gemandateerde).","evidenceIds":["e1","e5"]},"action":{"text":"Cannot transfer the land before it has (1°) drawn up a full or a limited soil remediation project for which a conformity certificate was issued, (2°) entered into an undertaking towards OVAM to carry out the further soil remediation and any aftercare, and (3°) provided financial security for that undertaking.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"OVAM finds, on the basis of the descriptive soil investigation report, the combined exploratory and descriptive report or the land information register, that the soil remediation standards are exceeded.","evidenceIds":["e1"]},{"text":"The land is risk land (a risk installation is or was established on it) affected by new soil contamination, that is contamination that arose after 28 October 1995. Mixed contamination follows this regime only if, on the split made under art. 27, the larger part arose after that date.","evidenceIds":["e5","e8","e9","e14"]},{"text":"Where the contamination by its special nature cannot be tested against soil remediation standards, the article applies correspondingly if serious soil contamination is present (§ 3).","evidenceIds":["e6"]},{"text":"There is a transfer of land within art. 2, 18°, among others the transfer inter vivos of ownership and the creation or ending inter vivos of a usufruct, long lease (erfpacht) or building right (opstal); expropriation is not a transfer.","evidenceIds":["e10","e11","e12","e13"]}],"exceptions":[{"text":"Art. 105, § 1: the transferor (or mandatary) need not meet § 2 if OVAM finds one of these grounds met: (1°) the contamination did not arise on the land to be transferred; (2°) a transferor that is a user cumulatively meets the conditions of art. 12, § 1, first paragraph; (3°) a transferor that is an owner cumulatively meets the conditions of art. 12, § 2, first paragraph. Points 2° and 3° add: a user or owner that meets those conditions for part of the contamination is exempt from the remediation duty for that part; the user is also exempt for the contamination, or the part of it, for which the operator present on the land does not meet the conditions of art. 12, § 1, and the owner for that for which the operator or user present on the land does not meet them. All this applies, unless OVAM shows one of the elements of art. 105, § 2 about a legal predecessor. Ground 1° is held in lk-3e3d3584-9640-4857-83b6-8f016afb774a; the request deadline in lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a.","evidenceIds":["e15","e24","e25","e26","e16"]},{"text":"§ 4: without prejudice to art. 105, the article does not apply to contamination of the water bed that arose on the land to be transferred, nor to soil contamination of land caused by the spread of that water-bed contamination.","evidenceIds":["e7"]},{"text":"Art. 115, § 1: the transfer can still take place if the accelerated transfer procedure is followed (route held in lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25; its own conditions in lk-7f5e718f-635a-4544-9e64-ac9b3677aece).","evidenceIds":["e17"]},{"text":"Art. 102, § 1: arts. 104 to 115 do not apply to the transfer of a private unit in co-ownership for which art. 30 requires no exploratory soil investigation.","evidenceIds":["e18"]},{"text":"Art. 102bis: on a merger of municipalities risk land can be transferred without first meeting arts. 102 to 115.","evidenceIds":["e19"]},{"text":"VLAREBO art. 148: at a public sale where the acquirer takes over the duties under VLAREBO art. 147, the transfer can take place before the undertaking (2°) and the security (3°) are in place, if the sale conditions provide that the sale is dissolved when the acquirer does not meet them within 45 days after the transfer; the project with conformity certificate (1°) is not deferred.","evidenceIds":["e20"]},{"text":"Art. 82undecies: on a transfer of risk land, arts. 104 to 115 do not apply to the soil contamination for which the Fund (the legal person recognised under art. 14 of the cooperation agreement of 25 July 2018 on the remediation of petrol stations and heating-oil tanks, art. 82bis, 2° and 4°) has declared an application for intervention under title III of that agreement admissible and complete. Other contamination of the same land stays under these articles. The rule is recorded in lk-a5f67aec-a297-4b74-adc9-d6d73a2b6e79.","evidenceIds":["e21","e22","e23"]}],"timing":[{"text":"Before the transfer takes place; the article sets no number of days.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 104 is quoted in Codex version 1505131 (from 22 June 2024), without an end date and without an archived future version; earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Construction relevance: concerns a construction company as a party to a transfer of its own yard, depot or development land; it is not a duty of a contractor that only carries out works on a client's land.","Points 1° to 3° are listed without a conjunction; they are read as cumulative because the transfer cannot take place before the transferor has done what the list states.","Not recorded here: how the security is given (VLAREBO arts. 8 to 12), who may take over the duties (VLAREBO art. 147, lk-17915250-6cd2-41f4-b088-a46d43abdce1) and what a full or limited remediation project contains. The amount of the security is set by OVAM per file and is unknown here.","Consequence of a breach (read, not recorded here): art. 116, § 2 lets the acquirer claim nullity of a transfer made in breach of \"afdeling II\" of the chapter; art. 116, § 3 makes the unlawful transfer of risk land unenforceable against OVAM. In the table of contents of the archived Codex file, title III, chapter VIII, \"Afdeling II Overdracht van risicogronden\" holds arts. 102 to 115, this article included.","Appeal (read, not recorded here): art. 108 opens the appeal of arts. 153 to 155 against OVAM decisions under arts. 104 and 105; its future version (Codex 1429127, start 3000-01-01, commencement unknown) contains only \"...\".","The separate step of § 1 (descriptive soil investigation before the transfer on clear indications of such contamination) is not recorded here.","Title III of the cooperation agreement of 25 July 2018 was not read; what makes an application to the Fund admissible and complete is unknown here (art. 82undecies).","LR5 improvement 2026-12-23: added the exception of art. 82undecies; the art. 105, § 1 exception now names the partial exemption and the exemption because of an operator or user present on the land; the reservation on the place of the article in \"afdeling II\" was dropped after reading the table of contents.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502","evidenceIds":["e14"],"note":"Art. 27, § 2 decides whether mixed contamination follows the regime for new contamination and therefore this article."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e15","e16","e19","e24","e25","e26"],"note":"Start of the archived Codex Vlaanderen version of Art. 105, Art. 102bis, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-942e4985-7993-482d-bbd0-b412ae9d27d1

- inputSha256: `7555778b8587bc38717919dec5a46cb33d9aa2c56b442f57c4598191dd7f720f`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-09ebf02a9f42d7279c66e14b (context), flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (cited), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (context), flemish-soil-decree-2006/p-947cea77898d49958aee24c6 (context), flemish-soil-decree-2006/p-79fe547ed71c75817acf51e2 (cited), flemish-soil-decree-2006/p-60d959765e9fd812090cc1a8 (context), flemish-soil-decree-2006/p-f5d0c1bcb437888ef9852571 (context), flemish-soil-decree-2006/p-e354834b6aef262b42c395a0 (cited), flemish-soil-decree-2006/p-4b3e197738f65128461ebd22 (context), flemish-soil-decree-2006/p-ee692fe745af6021a41f48ef (cited), flemish-soil-decree-2006/p-77e160a1c0cd4549bcb8e9b6 (context), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (cited), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-942e4985-7993-482d-bbd0-b412ae9d27d1","kind":"deadline","title":"Soil Decree art. 22, third paragraph (current version from 20 July 2024), with arts. 153 and 154, § 1 (not in the future versions, commencement unknown): any interested party may lodge a non-suspensive appeal with the Flemish Government against OVAM's decisions under art. 22, first and second paragraphs (summons and term), by registered letter or delivery against receipt within thirty days after notification (the term's start day and its expiry computed under art. 4, § 1) and with a copy of the decision, on pain of inadmissibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-b456f89019a75ff3a172411b","versionId":"1510477","versionStart":"2024-07-20","versionEnd":"2999-12-31","quote":"Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-79fe547ed71c75817acf51e2","versionId":"1124492","versionStart":"2009-02-14","versionEnd":"2999-12-31","quote":"Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :"},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;"},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;"},{"id":"e11","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs."},{"id":"e12","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-a237270a7b9f6297d0ff84d7","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt."}],"actor":{"text":"Any interested party (alle belanghebbenden), such as the operator, user or owner OVAM summoned.","evidenceIds":["e1","e2"]},"action":{"text":"May lodge an appeal with the Flemish Government against OVAM's decisions under art. 22, first and second paragraphs, in accordance with arts. 153 to 155.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The appeal is lodged by registered letter or delivered against a receipt, with a copy of the contested decision, each on pain of inadmissibility.","evidenceIds":["e3","e4"]},{"text":"Other documents the Flemish Government prescribes must also be attached, on pain of inadmissibility (art. 154, § 1, second paragraph); whether such implementing rules exist was not read and is unknown.","evidenceIds":["e5"]},{"text":"Art. 4, § 2 allows notifications, communications and procedures under the decree and its implementing orders, as determined by the Flemish Government, to take place digitally under rules the Flemish Government sets; whether such rules provide a digital route for this appeal was not read and is unknown.","evidenceIds":["e13"]},{"text":"The appeal is non-suspensive.","evidenceIds":["e2"]},{"text":"Scope of review (art. 155, § 1): a full appeal where the decision concerns the designation of the remediation-liable person or exemption, except for parts in which OVAM ruled as soil remediation expert; otherwise a marginal review of manifest unreasonableness. Which of the two applies to a summons or a term decision under art. 22 is a reading of the text, not settled (see the limitations).","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Art. 153 does not apply to cases for which the appeal procedure of arts. 146 to 152 is laid down.","evidenceIds":["e2"]}],"timing":[{"text":"Thirty days after notification of OVAM's decision, on pain of inadmissibility (art. 154, § 1, version from 20 August 2026).","evidenceIds":["e3"]},{"text":"Start of the term (art. 4, § 1, version from 1 April 2019, which applies to the terms in the decree unless a provision says otherwise; art. 154, § 1 sets no other start rule): where OVAM notified the decision by registered letter with acknowledgment of receipt, on the first day after the day the letter was offered at the addressee's domicile or registered or administrative seat (1°); by registered or ordinary letter, on the third working day after the day the letter was handed to the postal services, unless the addressee proves otherwise (2°); by delivery against receipt, on the day after the date of the receipt (3°); a digital notification is not covered by art. 4, § 1 and its start day is unknown.","evidenceIds":["e3","e8","e9","e10","e11"]},{"text":"End of the term (art. 4, § 1, last paragraph): it expires at midnight of its last day; if the last day is a Saturday, Sunday or legal holiday, it expires on the next working day.","evidenceIds":["e12"]}],"quantities":[{"text":"30 days, counted from the start day under art. 4, § 1 and extended to the next working day when the last day is a Saturday, Sunday or legal holiday.","evidenceIds":["e3","e8","e12"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1510477) is dated from 20 July 2024 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429111) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Versions: art. 153 from 14 February 2009 (Codex 1124492) and art. 154, § 1 from 20 August 2026 (Codex 1548629), both with publisher end 2999-12-31; their future versions (start 3000-01-01) read only '...'. What appeal route, if any, replaces this one once the future versions take effect is unknown.","Art. 155, § 1 makes the appeal a full appeal where it concerns an OVAM decision on the designation of the remediation-liable person ('de aanduiding van de saneringsplichtige') or on exemption, except for parts in which OVAM ruled as soil remediation expert, and limits it to a marginal review of manifest unreasonableness in other cases. On its wording a summons under the first paragraph, which designates the operator, user or owner, appears to be such a designation and so a full appeal, while a term decision under the second paragraph appears to fall under the marginal review; both are readings of the text, not settled, and the scope of review is unknown. Art. 154, § 2 and art. 155, §§ 2-3 are not recorded here. The appeal against an art. 23 exemption decision (art. 23, § 4, current version 1248590, passage p-14c2349752953b82f8752a96) is not recorded here, and no other record was found to cover it.","The appeal (art. 153) is 'niet-schorsend' (non-suspensive): lodging it does not by itself suspend OVAM's decision.","Negative scenario: an appeal lodged after the thirty-day term computed under art. 4, § 1 has expired (start day per mode of notification; rollover to the next working day when the last day is a Saturday, Sunday or legal holiday) is inadmissible.","The removal of this appeal in the future version (commencement unknown) is recorded in lk-7dec08d7-a6ed-4501-b50f-67640de4adba.","LR5 improvement 2026-12-11: added the Government's power to prescribe further documents on pain of inadmissibility (art. 154, § 1, second paragraph; implementing rules unread) as a condition, and quoted art. 155, § 1 for the scope of the appeal, stated as a reading with the scope unknown.","LR5 improvement 2026-12-11: arts. 154 and 155 are archived only in their current versions from 20 August 2026 (Codex 1548629, 1548630); earlier versions are not in the archive. For a decision notified before 20 August 2026 the applicable form, term and appeal scope are unverified.","LR5 improvement 2026-12-11: the timing now applies art. 4, § 1 (version from 1 April 2019, the only archived version), quoted as evidence: the thirty days start on the day that provision sets for the mode of notification and a term ending on a Saturday, Sunday or legal holiday runs to the next working day; the negative scenario no longer counts the thirty days from the notification itself. 'Werkdag' is not defined in the passage read, and which mode OVAM uses for a given decision is a fact of the notification.","LR5 improvement 2026-12-11: added the art. 4, § 2 digital route (version from 1 April 2019, e13) as a condition, as in the sibling appeal records, so the registered-letter form is not read as the only possible route; the art. 23, § 4 note now cites its passage and states that no record covers it.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 154, Art. 155, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-95361508-c4d5-4fef-b39f-4655f36c9f81

- inputSha256: `77f14d7f794f8cd89a124fd6d31df7c66e26c5d54e0f6cd14d231a53751f006f`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-e95a4a25319ada1890b16299 (context), flemish-soil-decree-2006/p-e0a77223d209270043cc2432 (cited), flemish-soil-decree-2006/p-9b6421d5d19ae8d5e916cc4c (context), flemish-soil-decree-2006/p-5a7970108f56a8bf428849ad (context), flemish-soil-decree-2006/p-fc73c9266de8d92c73dd1553 (cited), flemish-soil-decree-2006/p-9c870695c216e9a8f05b3be6 (context), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95361508-c4d5-4fef-b39f-4655f36c9f81","kind":"deadline","title":"Soil damage incident treatment: immediate action and 180-day maximum","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-e0a77223d209270043cc2432","versionId":"1248621","versionStart":"2015-01-01","quote":"§ 2. De bevoegde overheid kan een schadegeval vaststellen, een uitspraak doen over de aanpak van een schadegeval en maatregelen tot behandeling van bodemverontreiniging bij schadegevallen opleggen. De bevoegde overheid deelt haar beslissing binnen dertig dagen na ontvangst van de melding mee aan de personen, vermeld in artikel 80, voor zover deze door haar gekend zijn."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-e0a77223d209270043cc2432","versionId":"1248621","versionStart":"2015-01-01","quote":"De maatregelen tot behandeling van de bodemverontreiniging worden uiterlijk binnen honderdtachtig dagen na de kennisgeving van de beslissing, vermeld in het eerste lid, uitgevoerd."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-fc73c9266de8d92c73dd1553","versionId":"1256774","versionStart":"2017-02-23","quote":"De verplichting om onder leiding van een bodemsaneringsdeskundige de maatregelen tot behandeling van bodemverontreiniging bij schadegevallen onverwijld uit te voeren, rust op de volgende persoon :"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-fc73c9266de8d92c73dd1553","versionId":"1256774","versionStart":"2017-02-23","quote":"1° de exploitant, vermeld in titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, als op de grond waar de bodemverontreiniging tot stand is gekomen een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V;"},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-fc73c9266de8d92c73dd1553","versionId":"1256774","versionStart":"2017-02-23","quote":"2° bij gebrek aan een exploitant : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam;"},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-fc73c9266de8d92c73dd1553","versionId":"1256774","versionStart":"2017-02-23","quote":"3° bij gebrek aan een exploitant en gebruiker : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."}],"actor":{"text":"Responsible person under Article 80: qualifying operator, failing that the user, failing both the owner","evidenceIds":["e4","e5","e6"]},"action":{"text":"Execute the soil contamination treatment measures under the direction of a soil remediation expert without delay.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The competent authority establishes a damage incident and imposes treatment measures under Article 76 paragraph 2.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Carry out treatment without delay; the outer deadline is 180 days after notification of the authority's decision.","evidenceIds":["e2","e3"]},{"text":"Subject to a contrary provision, apply Article 4 paragraph 1 deadline expiry at midnight, extended to the next working day if the last day is a Saturday, Sunday or statutory public holiday.","evidenceIds":["e7"]}],"limitations":["Draft reading of archived Article 76. (Codex version 1248621; publisher start 2015-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The authority's separate 30-day notification duty under Article 76 paragraph 2 remains distinct; this proposition does not assert that duty as the actor's obligation. Apply Article 4 paragraph 1 notification-method-specific starting rules and any contrary provisions before computing a date. Article 76 paragraph 1 immediate incident reporting is separate."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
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

## lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1

- inputSha256: `f230355d4b575ef6926b1dda7b0315fd97fa277907fe54f5f8dc27feddf41e28`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-3e1e67f8a595e9e6ed4652cf (context), flemish-soil-decree-2006/p-f94e5b10442cf446831f0690 (cited), flemish-soil-decree-2006/p-c755b3cabfb0f7fb15bca131 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1","kind":"reference","title":"OVAM environmental screening decision and completeness","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-f94e5b10442cf446831f0690","versionId":"1535204","versionStart":"2025-12-01","quote":"§ 3. Op basis van de project-m.e.r.-screening neemt de OVAM een beslissing of een project-MER moet worden opgesteld. De OVAM neemt die beslissing op het ogenblik van en als onderdeel van de beslissing van de ontvankelijkheid en volledigheid van het bodemsaneringsproject. De beslissing of al dan niet een project-MER moet worden opgesteld, wordt ter beschikking gesteld van het publiek."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-f94e5b10442cf446831f0690","versionId":"1535204","versionStart":"2025-12-01","quote":"De beslissing dat een project-MER moet worden opgesteld, heeft van rechtswege de onvolledigheid van het bodemsaneringsproject tot gevolg."}],"actor":{"text":"OVAM and remediation project applicant","evidenceIds":["e1","e2"]},"action":{"text":"OVAM decides whether project-MER is needed as part of admissibility and completeness decision and publishes decision; requirement for project-MER renders remediation project incomplete by operation of law.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 47bis. (Codex version 1535204; publisher start 2025-12-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 47bis, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-soil-decree-2006 p-e032c4aef3e1b9ef8840276a (context by lk-5cb88882-2df7-42b3-8e1d-ce7047ed7bcc, lk-70c000e7-6727-4f6f-968e-948fd56dbe03)

```text
Met behoud van de toepassing van de bestaande regelingen krachtens andere wetten, decreten en uitvoeringsbesluiten tot aanmoediging van de toepassing van maatregelen die mede de bescherming van de bodem beogen, kan de Vlaamse Regering voorzien in een specifieke steunregeling tot aanmoediging van de toepassing door bodemgebruikers van maatregelen ter bescherming van de bodem waardoor alleszins een hogere kwaliteit voor natuur en milieu wordt bereikt dan de basiskwaliteit. Met basiskwaliteit voor natuur en milieu wordt die kwaliteit bedoeld die wordt bereikt door het naleven van de gebruikelijke goede landbouwmethoden, door het naleven van de eisen gesteld in artikelen 3, 4 en 5 van verordening 1782/2003 en door het naleven van voorschriften vastgesteld in regelgeving betreffende natuur en milieu.
De Vlaamse Regering bepaalt de inhoud, de hoogte, de voorwaarden en de procedure van deze steun.
```

### flemish-soil-decree-2006 p-838e7792a7b6dce379f67010 (cited by lk-5cb88882-2df7-42b3-8e1d-ce7047ed7bcc)

```text
§ 1. De OVAM is bevoegd om de eigenaars en de gebruikers van gronden waar een oriënterend bodemonderzoek, site-onderzoek, beschrijvend bodemonderzoek, waterbodemonderzoek, bodemsanering of de andere maatregelen, vermeld in hoofdstuk VI van titel III, moeten worden uitgevoerd, het bevel te geven om de door de OVAM aangewezen personen op deze gronden toe te laten zodat ze ter plaatse de nodige verrichtingen kunnen doen. Bij de uitvoering van hun opdracht kunnen de personeelsleden van de OVAM de bijstand van de lokale en federale politie vorderen.
```

### flemish-soil-decree-2006 p-ef0051f0d7b850823cc265a5 (context by lk-5cb88882-2df7-42b3-8e1d-ce7047ed7bcc)

```text
§ 2. De OVAM kan het bevel geven om de door haar aangewezen personen toe te laten om een oriënterend bodemonderzoek, site-onderzoek, beschrijvend bodemonderzoek, waterbodemonderzoek, bodemsanering of de andere maatregelen, vermeld in hoofdstuk VI van titel III, uit te voeren of om over te gaan tot het nemen van monsters of tot het wegnemen of behandelen van verontreinigende stoffen, van een deel van de bodem of van gebouwen.
```

### flemish-soil-decree-2006 p-46c98ec1337abdfae22706c7 (cited by lk-5cb88882-2df7-42b3-8e1d-ce7047ed7bcc)

```text
§ 3.Wanneer dit nuttig is voor het oriënterend bodemonderzoek, het site-onderzoek, het beschrijvend bodemonderzoek, het waterbodemonderzoek, de bodemsanering of de andere maatregelen, vermeld in hoofdstuk VI van titel III, kunnen de door OVAM aangewezen personeelsleden en de bodemsaneringsdeskundigen of de personen die onder hun leiding of toezicht staan, delen of aanhorigheden van woonge-legenheden betreden mits voorafgaande schriftelijke machtiging door de voorzitter van de rechtbank van eerste aanleg.
```

### flemish-soil-decree-2006 p-10863f37cfd27c2962b447d2 (context by lk-5cb88882-2df7-42b3-8e1d-ce7047ed7bcc)

```text
De Vlaamse Regering brengt jaarlijks bij het Vlaams Parlement omstandig verslag uit over de uitvoering van het decreet.
```

### flemish-soil-decree-2006 p-a237270a7b9f6297d0ff84d7 (cited by lk-638cdfd5-38c0-48f0-b926-6177de8d51e8, lk-69294932-5eaf-4ad2-b546-d8161edcc3d7, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt.
```

### flemish-soil-decree-2006 p-0d1572ded0d328df61e44ef8 (cited by lk-638cdfd5-38c0-48f0-b926-6177de8d51e8, lk-69294932-5eaf-4ad2-b546-d8161edcc3d7, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
De verplichting om in de gevallen, vermeld in artikel 9, met betrekking tot de verontreinigde gronden een beschrijvend bodemonderzoek en bodemsanering uit te voeren, rust op de volgende personen :
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant, vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant werd vrijgesteld van de verplichting op grond van artikel 12, § 1 : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker werden vrijgesteld van de verplichting op grond van artikel 12, § 1 : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
Als de zelfstandige saneringsplicht, vermeld in artikel 9, niet onverwijld wordt uitgevoerd, kan de OVAM de saneringsplichtige, vermeld in het eerste lid, wijzen op zijn zelfstandige saneringsplicht en hierbij de termijn bepalen waarbinnen het beschrijvend bodemonderzoek of de bodemsanering wordt uitgevoerd. Alle belanghebbenden kunnen tegen deze beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-78dea8af94d7194f806eee93 (context by lk-638cdfd5-38c0-48f0-b926-6177de8d51e8, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
§ 1. Een oriënterend bodemonderzoek heeft tot doel uit te maken of er duidelijke aanwijzingen zijn voor de aanwezigheid van bodemverontreiniging.
```

### flemish-soil-decree-2006 p-3f70e56047fefa3b9914aa1d (cited by lk-638cdfd5-38c0-48f0-b926-6177de8d51e8, lk-77a36117-0d2f-419c-a52a-656cd544325f, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
§ 1. De exploitant is niet verplicht om het beschrijvende bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief voldoet aan de voorwaarden, vermeld in het eerste lid, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker.
```

### flemish-soil-decree-2006 p-12851653f73f807507d24bea (cited by lk-638cdfd5-38c0-48f0-b926-6177de8d51e8, lk-77a36117-0d2f-419c-a52a-656cd544325f, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;
3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd. De Vlaamse Regering kan bepalen met welke elementen rekening moet worden gehouden bij de beoordeling of de eigenaar niet op de hoogte was of niet op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving;
4° ...
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de eigenaar voor een deel van de bodemverontreiniging cumulatief voldoet aan de voorwaarden, vermeld in het eerste lid, wordt de eigenaar voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
```

### flemish-soil-decree-2006 p-4861674f5752aac13d119f17 (cited by lk-638cdfd5-38c0-48f0-b926-6177de8d51e8, lk-77a36117-0d2f-419c-a52a-656cd544325f)

```text
§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 11, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had.
```

### flemish-soil-decree-2006 p-d6859018a23a37f58f2e6b49 (context by lk-638cdfd5-38c0-48f0-b926-6177de8d51e8, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
§ 1. De Vlaamse Regering stelt bodemsaneringsnormen vast. Deze bodemsaneringsnormen beantwoorden aan een niveau van bodemverontreiniging dat een aanmerkelijk risico inhoudt van negatieve effecten voor de mens of het milieu, gelet op de kenmerken van de bodem en de functies die deze vervult.
```

### flemish-soil-decree-2006 p-274a0d517be488b80925f489 (cited by lk-638cdfd5-38c0-48f0-b926-6177de8d51e8, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
§ 2. Als er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, wordt onverwijld een beschrijvend bodemonderzoek uitgevoerd.
```

### flemish-soil-decree-2006 p-a7dfa620d8ce06db27a9f853 (cited by lk-638cdfd5-38c0-48f0-b926-6177de8d51e8, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
§ 3. Als het beschrijvend bodemonderzoek aantoont dat de bodemsaneringsnormen overschreden zijn, wordt onverwijld overgegaan tot bodemsanering.
```

### flemish-soil-decree-2006 p-b90ecb9ce532f1fb744acb67 (context by lk-638cdfd5-38c0-48f0-b926-6177de8d51e8, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
§ 4. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan bodemsaneringsnormen kan worden getoetst of als voor verontreinigende stoffen geen bodemsaneringsnormen zijn vastgesteld, geldt het saneringscriterium, vermeld in artikel 19, § 1 en § 2.
```

### flemish-soil-decree-2006 p-c131c6ea2ae4af0d11c30f14 (cited by lk-638cdfd5-38c0-48f0-b926-6177de8d51e8, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
§ 5. De bepalingen van § 2 en § 4 zijn niet van toepassing op schadegevallen die conform de bepalingen van artikel 74 tot en met 82 worden behandeld.
```

### flemish-soil-decree-2006 p-78c424dada467c41a117b496 (context by lk-638cdfd5-38c0-48f0-b926-6177de8d51e8, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
§ 1. Om de verspreiding van bodemverontreiniging te beheersen en het duurzame gebruik van bodemmaterialen te bevorderen stelt de Vlaamse Regering nadere regelen vast betreffende de voorwaarden voor het gebruik van bodemmaterialen, de procedure voor het traceren van bodemmaterialen en de taken die een bodembeheerorganisatie, tussentijdse opslagplaats, grondreinigingscentrum en inrichting voor de opslag en behandeling van bagger- en ruimingsspecie als vermeld in artikel 139 hierbij vervult.
Bij het bepalen van nadere regels betreffende de voorwaarden voor het gebruik van bodemmaterialen, vermeld in het eerste lid, kan de Vlaamse Regering waarden voor het gebruik van bodemmaterialen vaststellen.
De waarden voor vrij gebruik van bodemmaterialen zijn gelijk aan de richtwaarden voor bodemkwaliteit, vermeld in artikel 3, §2.
```

### flemish-soil-decree-2006 p-6b82063272e8429464dca946 (context by lk-6475a303-f2db-416e-9f2a-b31601655d25, lk-72091937-3ef4-45f1-9fcf-0bc16e583df8, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
In de volgende gevallen moet voor een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek, een oriënterend bodemonderzoek worden uitgevoerd op initiatief en op kosten van de vereniging van mede-eigenaars voor 31 december 2014 :
1° voor de vestiging van de gedwongen mede-eigendom was een risico-inrichting gevestigd op de grond waarop de gedwongen mede-eigendom gevestigd is;
2° in de gemeenschappelijke delen was een risico-inrichting gevestigd die bestemd was ten behoeve van de gedwongen mede-eigendom.
Bij afwezigheid van een vereniging van mede-eigenaars wordt het oriënterend bodemonderzoek uitgevoerd op initiatief en op kosten van de mede-eigenaars.
```

### flemish-soil-decree-2006 p-1cc6f670adecf049a59f2ce5 (cited by lk-6475a303-f2db-416e-9f2a-b31601655d25, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. Risicogronden kunnen slechts overgedragen worden als er vooraf een orienterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd.
In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek. Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht.
De eigenaar van de risicogrond die een vrijstelling van de bodemonderzoeksplicht, vermeld in artikel 31, § 1, heeft verkregen, is van rechtswege vrijgesteld van de onderzoeksplicht, vermeld in het eerste lid en artikel 29, als sedert de vrijstellingsbeslissing op de risicogrond geen risico-inrichtingen zijn geëxploiteerd.
```

### flemish-soil-decree-2006 p-92dd74a43c0e9dfe587778da (cited by lk-6475a303-f2db-416e-9f2a-b31601655d25, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 2. Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30.
```

### flemish-soil-decree-2006 p-cfc966c107c479403edefab8 (cited by lk-6475a303-f2db-416e-9f2a-b31601655d25, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
§ 1. Bodemsanering is er bij nieuwe bodemverontreiniging op gericht om de richtwaarden voor de bodemkwaliteit te realiseren.
```

### flemish-soil-decree-2006 p-b456f89019a75ff3a172411b (cited by lk-6475a303-f2db-416e-9f2a-b31601655d25, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395, lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-9609c0b7-a12c-4506-ab67-a2801deaeb8c)

```text
Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1: de gebruiker van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en waarin het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
In afwijking van het eerste lid rust de verplichting tot bodemsanering van rechtswege op de persoon die door de OVAM is aangemaand om een beschrijvend bodemonderzoek uit te voeren als dat bodemonderzoek een ernstige historische bodemverontreiniging tot stand gekomen op de betreffende grond aantoont, met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23. Als de aangemaande persoon conform artikel 23 na het beschrijvend bodemonderzoek vrijstelling van de verplichting tot bodemsanering verkrijgt die van rechtswege op hem rust, herneemt de OVAM haar bevoegdheid, vermeld in het eerste en tweede lid. Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt.
```

### flemish-soil-decree-2006 p-743fb1bd6d5a1f144d8aee4c (cited by lk-6475a303-f2db-416e-9f2a-b31601655d25, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395, lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-9609c0b7-a12c-4506-ab67-a2801deaeb8c)

```text
§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan.
De nieuwe gemeente voert de volgende verplichtingen uit na de samenvoeging van de gemeenten:
1° de uitvoering van een oriënterend bodemonderzoek op de overgedragen risicogronden en de indiening van het verslag ervan bij de OVAM. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag ervan wordt bij de OVAM ingediend binnen drie jaar na de datum van de samenvoeging van de gemeenten;
2° als conform artikel 104, §1, of artikel 109, §1, een beschrijvend bodemonderzoek noodzakelijk is: de uitvoering van het beschrijvend bodemonderzoek en de indiening van het verslag ervan bij de OVAM binnen de termijn die de OVAM bepaalt;
3° als conform artikel 104, §2, of artikel 109, §2, bodemsanering noodzakelijk is: de uitvoering van de bodemsanering binnen de termijn die de OVAM bepaalt.
Binnen één jaar na de samenvoeging van de gemeenten maakt de nieuwe gemeente een inventaris op van al haar risicogronden die vallen onder de respectieve verplichtingen, vermeld in het tweede lid, en bezorgt ze de inventaris aan de OVAM.
```

### flemish-soil-decree-2006 p-a31db5d01b7746f20ac2ad78 (context by lk-6475a303-f2db-416e-9f2a-b31601655d25, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395, lk-9609c0b7-a12c-4506-ab67-a2801deaeb8c)

```text
§2. Paragraaf 1 is van overeenkomstige toepassing op de overdracht van risicogronden van de openbare centra voor maatschappelijk welzijn van de samengevoegde gemeenten aan het nieuwe openbaar centrum voor maatschappelijk welzijn van de nieuwe gemeente.
```

### flemish-soil-decree-2006 p-e033ae280449003aa490cc21 (context by lk-69294932-5eaf-4ad2-b546-d8161edcc3d7)

```text
§ 2. Het oriënterend bodemonderzoek wordt op initiatief en op kosten van de exploitant uitgevoerd.
```

### flemish-soil-decree-2006 p-00f837685556155237967b0f (cited by lk-69294932-5eaf-4ad2-b546-d8161edcc3d7)

```text
§ 3. De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in § 1. Op straffe van niet-ontvankelijkheid wordt uiterlijk op de datum van de melding aan de OVAM een verslag van het oriënterende bodemonderzoek of, in voorkomend geval, een verslag van het oriënterende en het beschrijvende bodemonderzoek bezorgd. De melding moet, op straffe van niet-ontvankelijkheid, gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting.
De Vlaamse Regering kan nadere regelen vaststellen betreffende de modaliteiten van deze melding.
```

### flemish-soil-decree-2006 p-aeb9447882a808f53b660a05 (context by lk-69294932-5eaf-4ad2-b546-d8161edcc3d7)

```text
§ 4. Als de OVAM op basis van het oriënterend bodemonderzoek van oordeel is dat er duidelijke aanwijzingen zijn dat de risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, of door een ernstige nieuwe of historische bodemverontreiniging, maant ze binnen een termijn van zestig dagen na ontvangst van de ontvankelijke melding van sluiting de exploitant, vermeld in § 2, aan om een beschrijvend bodemonderzoek uit te voeren.
Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek of het verslag van oriënterend en beschrijvend bodemonderzoek van oordeel is dat de nieuwe bodemverontreiniging de bodemsaneringsnormen overschrijdt of dat er sprake is van een ernstige nieuwe of historische bodemverontreiniging, maant ze de exploitant, vermeld in § 2, binnen een termijn van zestig dagen na ontvangst van het verslag van beschrijvend bodemonderzoek of het verslag van oriënterend en beschrijvend bodemonderzoek aan om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
Op verzoek van de OVAM stelt de exploitant financiële zekerheden tot waarborg van de uitvoering van zijn verplichtingen, vermeld in het eerste en tweede lid. De Vlaamse Regering bepaalt de wijze waarop die financiële zekerheden worden gesteld.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
```

### flemish-soil-decree-2006 p-4fdadd023277946bea214c77 (context by lk-69294932-5eaf-4ad2-b546-d8161edcc3d7)

```text
De bepalingen van artikel 54 zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-d02055c93e3680c213b808b5 (cited by lk-69294932-5eaf-4ad2-b546-d8161edcc3d7)

```text
§ 1. Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was.
```

### flemish-soil-decree-2006 p-fee08f0fb91634344777a0e5 (context by lk-69294932-5eaf-4ad2-b546-d8161edcc3d7, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06, lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9be3b495b3658523159c337e (cited by lk-69294932-5eaf-4ad2-b546-d8161edcc3d7, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06, lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :
1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;
2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs.
De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag.
```

### flemish-vlarebo-2007 p-3bee78df6ed9bf8b52ad72cb (context by lk-69294932-5eaf-4ad2-b546-d8161edcc3d7)

```text
De verplichtingen die krachtens artikel 102 tot en met 112 van het Bodemdecreet moeten worden vervuld voordat tot overdracht van een risicogrond kan worden overgegaan, kunnen worden overgenomen door de volgende personen :
1° de verwerver. In dat geval meldt de verwerver, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen;
2° een persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren. Die persoon meldt aan de OVAM dat hij gebruik wenst te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen. Hij voegt bij die melding een afschrift van die rechtsgeldige titel;
3° een derde. In dat geval melden de derde, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen.
De financiële zekerheid in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115, § 4, 2°, van het Bodemdecreet, kan worden gesteld door de overdrager of een derde. In dat geval melden de verwerver en de overdrager of de derde dat ze met onderlinge toestemming gebruik wensen te maken van die mogelijkheid.
```

### flemish-vlarebo-2007 p-987cf6eaa684f45738283d65 (cited by lk-69294932-5eaf-4ad2-b546-d8161edcc3d7)

```text
De melding van sluiting van een risico-inrichting, vermeld in artikel 122, § 3, van het Bodemdecreet, moet bij brief worden gericht aan de OVAM.
De melding moet gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting. Het model van dat meldingsformulier wordt vastgesteld bij besluit van de minister en voorziet in ieder geval in de opvraging van de volgende gegevens :
1° de gegevens van de exploitant;
2° de gegevens van de persoon die de melding doet;
3° de identificatie van de grond waar de risico-inrichting gevestigd was;
4° de verwijzing naar het verslag van het laatst uitgevoerde oriënterend bodemonderzoek of oriënterend en beschrijvend bodemonderzoek;
5° de datum van de sluiting of voorgenomen sluiting van de risico-inrichting;
6° gegevens op basis waarvan kan worden bepaald of krachtens het Bodemdecreet voor de sluiting van de risico-inrichting geen nieuw oriënterend bodemonderzoek moet worden uitgevoerd;
7° het bewijs van lastgeving als de exploitant niet de melding doet.
```

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (context by lk-69294932-5eaf-4ad2-b546-d8161edcc3d7)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-soil-decree-2006 p-11c05d700f7ac597955bb054 (context by lk-69ea22ff-f212-41b0-9474-57b4fab7af36)

```text
§ 3. De bodemsanering kan worden uitgevoerd door een andere persoon dan de saneringsplichtige personen, vermeld in § 1.
```

### flemish-soil-decree-2006 p-872cf3769468a34dd4deb6a1 (cited by lk-69ea22ff-f212-41b0-9474-57b4fab7af36)

```text
De bepalingen van hoofdstuk V en hoofdstuk VI zijn van overeenkomstige toepassing op de bodemsanering van waterbodems, met uitzondering van de bepalingen vastgesteld krachtens artikelen 48, 51, 58, § 2, en 66, voor zover de saneringswerken plaatsvinden binnen een strook vanaf de bovenste rand van het talud van het oppervlaktewaterlichaam tot vijf meter landinwaarts.
```

### flemish-soil-decree-2006 p-826913472e6f9978d714cb7c (context by lk-69ea22ff-f212-41b0-9474-57b4fab7af36)

```text
§ 1. De OVAM kan een site vaststellen op basis van bodemverontreiniging of potentiële bodemverontreiniging. Die vaststelling wordt bij uittreksel in het Belgisch Staatsblad bekendgemaakt.
```

### flemish-soil-decree-2006 p-f2ea9e77462a2832e051d214 (context by lk-70c000e7-6727-4f6f-968e-948fd56dbe03)

```text
De Vlaamse Regering kan maatregelen vaststellen ter bescherming van de bodem. Deze maatregelen kunnen algemene bindende voorschriften inzake het gebruik van de bodem inhouden.
```

### flemish-soil-decree-2006 p-a972ab9258959726d2fe08a8 (cited by lk-70c000e7-6727-4f6f-968e-948fd56dbe03)

```text
De Vlaamse Regering stelt de nadere regelen vast waarbinnen een administratieve overheid aanspraak kan maken op een subsidie ten behoeve van de uitvoering van maatregelen ter bescherming van de bodem. De Vlaamse Regering bepaalt de voorwaarden waaraan de door de administratieve overheid uit te voeren maatregelen moeten beantwoorden om te kunnen worden gesubsidieerd, stelt de nadere procedureregelen inzake de toekenning van de subsidies vast, en bepaalt de tussenkomst van het Vlaamse Gewest in de kostprijs van de bedoelde maatregelen.
De subsidies worden toegekend binnen de perken van de daartoe voorziene kredieten op de begroting van het Vlaamse Gewest.
```

### flemish-soil-decree-2006 p-d39862839ecea9f602fc9987 (context by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
...
```

### flemish-soil-decree-2006 p-9d20fa8782c8bd5c6a173584 (cited by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
Op basis van het gemotiveerd voorstel van de bodemsaneringsdeskundige in zijn verslag van bodemonderzoek doet de OVAM uitspraak over de verdeling. Alle belanghebbenden kunnen tegen die beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-bcb362d4612071d6ae150623 (cited by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 2. Als de OVAM op basis van de verdeling van oordeel is dat het grootste deel van de gemengde bodemverontreiniging vóór 29 oktober 1995 tot stand gekomen is, of dat het deel dat vóór 29 oktober 1995 ontstaan is even groot is als het deel dat na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing.
Als op basis van de verdeling het grootste deel van de gemengde bodemverontreiniging na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor nieuwe bodemverontreiniging, van toepassing.
```

### flemish-soil-decree-2006 p-947cea77898d49958aee24c6 (context by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06, lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in artikelen 126 en 127, beroep indienen bij de Vlaamse Regering overeenkomstig artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-79fe547ed71c75817acf51e2 (cited by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06, lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend.
```

### flemish-soil-decree-2006 p-60d959765e9fd812090cc1a8 (context by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06, lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
Bodemsaneringswerken worden uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de voorwaarden en de termijn vermeld in het conformiteitsattest en de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek aan dergelijke standaardprocedure worden de bodemsaneringswerken uitgevoerd volgens een code van goede praktijk.
```

### flemish-soil-decree-2006 p-f5d0c1bcb437888ef9852571 (context by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06, lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e, lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
§ 4. De uitspraak wordt op de wijze, vastgesteld krachtens artikel 51, bekendgemaakt.
```

### flemish-soil-decree-2006 p-e354834b6aef262b42c395a0 (cited by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06, lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e, lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet.
Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd.
```

### flemish-soil-decree-2006 p-4b3e197738f65128461ebd22 (context by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06, lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e, lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
§ 2. Binnen een termijn van veertien dagen na ontvangst van het beroep wordt de indiener van het beroep door de Vlaamse Regering of de daartoe gemachtigde ambtenaar in kennis gesteld over de ontvankelijkheid van het beroep.
```

### flemish-soil-decree-2006 p-ee692fe745af6021a41f48ef (cited by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06, lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan.
In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan.
```

### flemish-soil-decree-2006 p-77e160a1c0cd4549bcb8e9b6 (context by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06, lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
§ 2. Binnen een termijn van negentig dagen na de verzendingsdatum van de kennisgeving van het ontvankelijk beroep doet de Vlaamse Regering uitspraak over het beroep. De beslissing wordt binnen tien dagen na de datum ervan ter kennis gebracht van alle personen en overheidsorganen die in kennis werden gesteld van het ontvankelijke beroep.
```

### flemish-soil-decree-2006 p-1525021332a20f911ba28f64 (context by lk-72091937-3ef4-45f1-9fcf-0bc16e583df8)

```text
In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten.
De verbintenis tot uitvoering van een bodemonderzoek, bodemsanering en eventuele nazorg die in het kader van een overeenkomst met toepassing van het eerste lid wordt aangegaan, moet worden uitgevoerd conform de voorwaarden en de termijn van de voormelde overeenkomst.
```

### flemish-soil-decree-2006 p-7c94da8cc001eb7a90ac2eec (cited by lk-72091937-3ef4-45f1-9fcf-0bc16e583df8)

```text
In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd:
1° in dat privatieve deel is of was een risico-inrichting gevestigd;
2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel.
Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of desgevallend de gemandateerde.
```

### flemish-vlarebo-2007 p-5cade6f85b76336e5eb0d9e0 (context by lk-72091937-3ef4-45f1-9fcf-0bc16e583df8)

```text
Met behoud van de toepassing van artikel 76 van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019, kan de OVAM in de volgende gevallen de uitbetaalde cofinanciering geheel of gedeeltelijk terugvorderen:
1° bij vaststelling dat de cofinanciering uitbetaald is op basis van onjuiste of onvolledige gegevens, opgenomen in de aanvraag tot cofinanciering;
2° bij vaststelling dat de bepalingen, vastgesteld bij of krachtens het Bodemdecreet, niet zijn nageleefd bij de uitvoering van het beschrijvend bodemonderzoek.
In geval van terugvordering wordt de Europese referentievoet voor terugvordering van onrechtmatig verleende staatssteun toegepast.
```

### flemish-vlarebo-2007 p-7070783f5b21753df632941f (cited by lk-72091937-3ef4-45f1-9fcf-0bc16e583df8)

```text
§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :
1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;
2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.
In de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :
1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :
a) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;
b) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;
2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;
3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;
4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.
Het nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-3f2d99b657b6a45f74ca1c09 (context by lk-72091937-3ef4-45f1-9fcf-0bc16e583df8)

```text
§ 2. ...
```

### flemish-soil-decree-2006 p-a2be85c2c69ac81a0705d1c5 (context by lk-77a36117-0d2f-419c-a52a-656cd544325f)

```text
§ 4. Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in § 1 tot en met § 3, een beroep indienen bij de Vlaamse Regering overeenkomstig artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (cited by lk-77a36117-0d2f-419c-a52a-656cd544325f, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395, lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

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

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (cited by lk-77a36117-0d2f-419c-a52a-656cd544325f, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395, lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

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

### flemish-soil-decree-2006 p-5c46604dca28804611dffb53 (cited by lk-77a36117-0d2f-419c-a52a-656cd544325f, lk-97618ab3-d7b0-4d9a-b367-277e7b24ef5a)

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

### flemish-soil-decree-2006 p-1f807c3873f43dc7b465a623 (context by lk-77a36117-0d2f-419c-a52a-656cd544325f, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
Dit decreet wordt aangehaald als: Bodemdecreet van 27 oktober 2006.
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

### flemish-soil-decree-2006 p-b01a9a10a624bb0e26a21a06 (context by lk-8835da77-d01d-4815-9d40-46e43d64647e)

```text
Om redenen van bodembescherming kunnen het Vlaamse Gewest, de provincies en de gemeenten onroerende goederen verwerven door onteigening voor het algemeen nut.
```

### flemish-soil-decree-2006 p-f04e2d01c5de1b6da138b98f (context by lk-8bd6d559-2c0d-40f6-97e2-606ca919ac78)

```text
§ 2. De Vlaamse Regering wijst die waterbodems met een ernstige bodemverontreiniging aan, evenals de gronden die verontreinigd zijn ten gevolge van de verspreiding van de verontreiniging van de waterbodem of het oppervlaktewater, waar bodemsanering prioritair moet plaatsvinden. De Vlaamse Regering kan zich bij de prioriteitsbepaling baseren op de stroomgebiedbeheerplannen, vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid.
```

### flemish-soil-decree-2006 p-efab74f12874401c32b08165 (context by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
...
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (cited by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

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

### flemish-soil-decree-2006 p-d52ebd4676ffa99bbb35f11c (context by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
§ 2. Als het wegens de kenmerken van de bodemverontreiniging of van de verontreinigde gronden niet mogelijk is de richtwaarden voor de bodemkwaliteit te realiseren door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, wordt de bodemsanering er minstens op gericht een betere bodemkwaliteit te verwezenlijken dan bepaald door de toepasselijke bodemsaneringsnormen.
Ingeval de grond in het kader van een voorlopig vastgesteld ontwerp van plan van aanleg, ruimtelijk uitvoeringsplan of projectbesluit een bestemming krijgt waarvoor strengere bodemsaneringsnormen gelden, worden de strengere bodemsaneringsnormen als saneringsdoel gehanteerd.
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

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

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-soil-decree-2006 p-2d8c64e199667b75fc2b93c9 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. Als de OVAM op basis van het oriënterend bodemonderzoek, vermeld in artikel 102, of het grondeninformatieregister van oordeel is dat er duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, kan de overdracht niet plaatsvinden voor de overdrager of, in voorkomend geval, de gemandateerde voor die bodemverontreiniging een beschrijvend bodemonderzoek heeft uitgevoerd en het verslag ervan aan de OVAM heeft bezorgd.
```

### flemish-soil-decree-2006 p-46c7dcb6c51ce0a8740627f6 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 2. Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek, het verslag van orienterend en beschrijvend bodemonderzoek of het grondeninformatieregister van oordeel is dat de bodemsaneringsnormen overschreden zijn, kan de overdracht niet plaatsvinden vooraleer de overdrager of desgevallend de gemandateerde :
1° een bodemsaneringsproject of een beperkt bodemsaneringsproject heeft opgesteld en hiervoor een conformiteitsattest werd afgeleverd;
2° jegens de OVAM de verbintenis heeft aangegaan de verdere bodemsanering en de eventuele nazorg uit te voeren;
3° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van de verbintenis, vermeld in 2°. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
De verplichting om de verdere bodemsanering en de eventuele nazorg uit te voeren moet voldaan worden overeenkomstig de voorwaarden van de eenzijdige verbintenis, vermeld in het eerste lid, 2°.
```

### flemish-soil-decree-2006 p-56ac02be5f2ddfd7f989d7f0 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 3. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan bodemsaneringsnormen kan worden getoetst, zijn de bepalingen van dit artikel van overeenkomstige toepassing als er een ernstige bodemverontreiniging aanwezig is.
```

### flemish-soil-decree-2006 p-0a65ed5a9624097630a8dc00 (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§4. De Vlaamse Regering kan nadere regels vaststellen over de wijze waarop de inhoud van de bodemverontreinigingsverkenner en de bodemverontreinigingsfiches wordt weergegeven.
```

### flemish-soil-decree-2006 p-375d1fa3b9c06c13f44911e4 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§4. Met behoud van de toepassing van artikel 105 zijn de bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging.
```

### flemish-soil-decree-2006 p-c01d6016091cdbc09638f6c3 (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. Als de OVAM op basis van het oriënterend bodemonderzoek, vermeld in artikel 102, of het grondeninformatieregister van oordeel is dat er duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een ernstige historische bodemverontreiniging, kan de overdracht niet plaatsvinden voor de overdrager of, in voorkomend geval, de gemandateerde voor die bodemverontreiniging een beschrijvend bodemonderzoek heeft uitgevoerd en het verslag ervan aan de OVAM heeft bezorgd.
```

### flemish-soil-decree-2006 p-bacf8683910d5749eca62bf4 (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
De OVAM kan een bodemverontreiniging kwalificeren als een vermengde bodemverontreiniging. De OVAM omschrijft de vermengde bodemverontreiniging en vermeldt de grond of gronden waar de vermengde bodemverontreiniging tot stand gekomen is.
Onder voorbehoud van andersluidende bepalingen in deze afdeling zijn de bepalingen van artikel 9 tot en met 11, artikel 13 tot en met 22, en artikel 24 tot en met 27 van toepassing op de vermengde bodemverontreiniging.
```

### flemish-soil-decree-2006 p-f02d650f177625ccc07565eb (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 5. Artikel XX.113, tweede lid, van het Wetboek van economisch recht is niet van toepassing op de wettelijke hypotheek inzake de verschuldigde kosten van de ambtshalve uitvoering krachtens de bepalingen van dit decreet, waarvoor een beslissing door de OVAM genomen werd en waarvan de betekening aan de personen, vermeld in artikel 160, is gedaan voor het vonnis van faillietverklaring.
```

### flemish-soil-decree-2006 p-653956a194dfd0d17bd96fe9 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 104, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:
1° de bodemverontreiniging is niet op de over te dragen grond tot stand gekomen;
2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, §1;
3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 2, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de eigenaar voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, § 1.
```

### flemish-soil-decree-2006 p-60b98cefc002b168be51130b (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de verplichtingen, vermeld in artikel 104, § 2, na te leven als de OVAM een van de volgende elementen aantoont :
1° een rechtsvoorganger van de overdrager heeft de bodemverontreiniging veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen tijdens de periode dat een rechtsvoorganger van de overdrager de grond in exploitatie, in gebruik of in eigendom had.
```

### flemish-soil-decree-2006 p-57b7c3e74700a3ce3dc6c76c (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 104 heeft plaatsgevonden.
```

### flemish-soil-decree-2006 p-c5803b5221c7ce3804a8e1e8 (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§3. Met behoud van de toepassing van artikel 110 zijn bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging.
```

### flemish-soil-decree-2006 p-aaa729f70ffdbec0071a2e19 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd.
```

### flemish-soil-decree-2006 p-0ebf46cecadaf3691d40b3e8 (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
§ 2. De overdrager of de gemandateerde of de verwerver of de persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren, meldt aan de OVAM zijn bedoeling om de versnelde overdrachtsprocedure toe te passen.
Zij voegen bij deze melding de volgende documenten :
1° het verslag van oriënterend en beschrijvend bodemonderzoek of het verslag van beschrijvend bodemonderzoek, voor zover de OVAM daarvan nog niet in het bezit is;
2° een kostenraming van de bodemsanering en de eventuele nazorg, opgemaakt door een bodemsa-neringsdeskundige;
3° ...
```

### flemish-vlarebo-2007 p-3b651ae05f059a743c466d68 (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
De risicogrond kan overgedragen worden als de OVAM haar beslissing heeft meegedeeld dat aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, voldaan is, en dat de afwijking vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, niet van toepassing is.
```

### flemish-vlarebo-2007 p-65e8bf9e35721e3e66d14632 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
In geval van openbare verkoop van een risicogrond waarbij de verwerver met toepassing van artikel 147 de uitvoering van de verplichtingen overneemt, kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld. Hetzelfde geldt voor de verplichtingen, vermeld in artikel 115, § 4, van het Bodemdecreet, in geval van openbare verkoop van een risicogrond door de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-101096c59b3923db0f05d1e8 (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
Het verslag van het waterbodemonderzoek dat uitgevoerd is krachtens artikel 124, § 1, van het Bodemdecreet, wordt binnen een termijn van dertig dagen na het afsluiten ervan bij de OVAM ingediend.
```

### flemish-soil-decree-2006 p-8881315440d742f4bfe95c7a (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
Als de doelstellingen van de maatregelen, vermeld in artikel 82sexies, worden bereikt, levert de OVAM een eindverklaring af waarin de resultaten van de uitgevoerde maatregelen worden vastgesteld. De OVAM bezorgt de eindverklaring aan de aanvrager en het Fonds.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-d6a9228aef82a386affbb111 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
In het kader van een overdracht van een risicogrond zijn de bepalingen van artikel 104 tot en met 115 niet van toepassing voor/op de bodemverontreiniging waarvoor het Fonds een aanvraag tot tussenkomst in het kader van titel III van het samenwerkingsakkoord van 25 juli 2018 ontvankelijk en volledig heeft verklaard.
```

### flemish-soil-decree-2006 p-6b8e210b7f4525e4e4c4908b (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
De OVAM en het Fonds maken praktische afspraken over de uitwisseling van informatie verkregen in het kader van de uitvoering van de bepalingen van deze afdeling.
```

### flemish-soil-decree-2006 p-079b58e863d442824e2833e5 (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
Het beroep schorst de uitvoering van de bestreden beslissingen, vermeld in artikel 146, tot de dag na de datum van de betekening van de beslissing.
```

### flemish-soil-decree-2006 p-b2a64a2f990014f0aa8d22d6 (cited by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
In deze afdeling wordt verstaan onder:
1° aanvrager: de huidige of vroegere eigenaar, gebruiker, exploitant of zijn gemandateerde die zich aanmeldt bij het Fonds;
2° Fonds: de rechtspersoon die erkend is conform artikel 14 van het samenwerkingsakkoord van 25 juli 2018;
3° gasolietank: elke tank die bij de eindgebruiker ligt voor opslag van gasolie voor verwarming, ongeacht het inhoudsvermogen, die gebruikt wordt of werd voor de verwarming van gebouwen, met inbegrip van alle leidingen van en naar de tank en de aansluitingen op de verwarmingsinstallatie;
4° samenwerkingsakkoord van 25 juli 2018: het samenwerkingsakkoord van 25 juli 2018 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de uitvoering en financiering van de bodemsanering van tankstations en gasolietanks voor verwarmingsdoeleinden.
```

### flemish-soil-decree-2006 p-4178dc85b1f1addb25eeefc2 (context by lk-91b2f8ce-13a8-4c95-ac87-804cf4ac2395)

```text
De bepalingen van deze afdeling zijn alleen van toepassing op de bodemverontreiniging waarvoor het Fonds een aanvraag tot tussenkomst in het kader van titel III van het samenwerkingsakkoord van 25 juli 2018 ontvankelijk en volledig heeft verklaard.
```

### flemish-soil-decree-2006 p-09ebf02a9f42d7279c66e14b (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
...
```

### flemish-soil-decree-2006 p-e95a4a25319ada1890b16299 (context by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 1. Als op een grond een schadegeval gebeurt, meldt de exploitant, gebruiker of eigenaar van de grond dit onverwijld aan de bevoegde overheid. In deze melding geeft de exploitant, gebruiker of eigenaar aan welke maatregelen hij eventueel reeds genomen heeft ter uitvoering van zijn zorgvuldigheidsplicht.
```

### flemish-soil-decree-2006 p-e0a77223d209270043cc2432 (cited by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 2. De bevoegde overheid kan een schadegeval vaststellen, een uitspraak doen over de aanpak van een schadegeval en maatregelen tot behandeling van bodemverontreiniging bij schadegevallen opleggen. De bevoegde overheid deelt haar beslissing binnen dertig dagen na ontvangst van de melding mee aan de personen, vermeld in artikel 80, voor zover deze door haar gekend zijn.
Als een schadegeval overeenkomstig het eerste lid wordt vastgesteld, zijn de bepalingen van artikel 9, § 2 en § 4, niet van toepassing.
De maatregelen tot behandeling van de bodemverontreiniging worden uiterlijk binnen honderdtachtig dagen na de kennisgeving van de beslissing, vermeld in het eerste lid, uitgevoerd.
```

### flemish-soil-decree-2006 p-9b6421d5d19ae8d5e916cc4c (context by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 1. Als de OVAM op basis van de resultaten opgenomen in het evaluatierapport van oordeel is dat er na de uitvoering van de maatregelen, vermeld in artikel 76, § 2, nog altijd bodemverontreiniging aanwezig is en dat er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, kan de OVAM de persoon, vermeld in artikel 11, aanmanen om een beschrijvend bodemonderzoek uit te voeren.
```

### flemish-soil-decree-2006 p-5a7970108f56a8bf428849ad (context by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
Als de maatregelen, vermeld in artikel 76, § 2, handelingen, inrichtingen of activiteiten omvatten die meldings- of vergunningsplichtig zijn krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of krachtens titel IV, hoofdstuk II, van de Vlaamse Codex Ruimtelijke Ordening, geldt de beslissing van de bevoegde overheid, vermeld in artikel 76, § 2, als meldingsakte of omgevingsvergunning.
```

### flemish-soil-decree-2006 p-fc73c9266de8d92c73dd1553 (cited by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
De verplichting om onder leiding van een bodemsaneringsdeskundige de maatregelen tot behandeling van bodemverontreiniging bij schadegevallen onverwijld uit te voeren, rust op de volgende persoon :
1° de exploitant, vermeld in titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, als op de grond waar de bodemverontreiniging tot stand is gekomen een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V;
2° bij gebrek aan een exploitant : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam;
3° bij gebrek aan een exploitant en gebruiker : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam.
```

### flemish-soil-decree-2006 p-9c870695c216e9a8f05b3be6 (context by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 1. De OVAM beheert een grondeninformatieregister waarin ze gegevens over gronden opneemt die haar in het kader van dit decreet of het decreet van 25 april 2014 betreffende complexe projecten worden bezorgd.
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

### flemish-soil-decree-2006 p-3e1e67f8a595e9e6ed4652cf (context by lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1)

```text
§ 2. In het geval, vermeld in paragraaf 1, wordt in het bodemsaneringsproject een project- m.e.r.-screening opgenomen waarin voor de voorgenomen activiteiten, vermeld in paragraaf 1, wordt aangegeven of er al dan niet aanzienlijke effecten voor mens en milieu te verwachten zijn. De inhoud van de project-m.e.r.-screening wordt nader geregeld in de standaardprocedure voor het bodemsaneringsproject.
```

### flemish-soil-decree-2006 p-f94e5b10442cf446831f0690 (cited by lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1)

```text
§ 3. Op basis van de project-m.e.r.-screening neemt de OVAM een beslissing of een project-MER moet worden opgesteld. De OVAM neemt die beslissing op het ogenblik van en als onderdeel van de beslissing van de ontvankelijkheid en volledigheid van het bodemsaneringsproject. De beslissing of al dan niet een project-MER moet worden opgesteld, wordt ter beschikking gesteld van het publiek.
Als besloten wordt dat een project-MER moet worden opgesteld, bevat de beslissing van de OVAM, vermeld in het eerste lid, de belangrijkste redenen waarom een project-MER moet worden opgesteld, waarbij verwezen wordt naar de relevante criteria, vermeld in bijlage I bij het decreet van 5 april 1995 houdende algemene bepalingen inzake het milieubeleid.
Als besloten wordt dat er geen project-MER hoeft te worden opgesteld, bevat de beslissing van de OVAM de belangrijkste redenen waarom er geen project-MER hoeft te worden opgesteld, waarbij verwezen wordt naar de relevante criteria, vermeld in bijlage I bij het voormelde decreet, en, als de exploitant die heeft voorgesteld, de kenmerken van het project of de geplande maatregelen om te vermijden of te voorkomen wat anders wellicht aanzienlijke nadelige milieueffecten zouden zijn geweest.
De OVAM houdt bij de beslissing, vermeld in het eerste lid, als dat relevant is, rekening met de resultaten van voorafgaande controles die zijn verricht of beoordelingen van de effecten op het milieu die zijn gemaakt met toepassing van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake het milieubeleid of met toepassing van andere gewestelijke of federale regelgeving.
Er hoeft geen project-MER te worden opgesteld als de OVAM van oordeel is dat een toetsing aan de criteria, vermeld in bijlage I van het voormelde decreet, uitwijst dat het voorgenomen project geen aanzienlijke gevolgen kan hebben voor het milieu en een project-MER redelijkerwijze geen nieuwe of bijkomende gegevens over aanzienlijke milieueffecten kan bevatten.
De beslissing dat een project-MER moet worden opgesteld, heeft van rechtswege de onvolledigheid van het bodemsaneringsproject tot gevolg.
```

### flemish-soil-decree-2006 p-c755b3cabfb0f7fb15bca131 (context by lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1)

```text
§ 1. Het bodembeleid is het beleid gericht op een duurzaam bodembeheer waarbij tegemoet gekomen wordt aan de behoeften van de huidige generaties zonder de mogelijkheden van toekomstige generaties om aan hun behoeften te voldoen in gedrang te brengen. Daarvoor dient het beleid de kwaliteit van de bodem door bodemsanering en bodembescherming te verzekeren, te behouden en te herstellen, zodat onze bodems in de toekomst nog zoveel mogelijk functies kunnen uitoefenen en er nog verschillende types landgebruik mogelijk blijven. Tevens is het bodembeleid er op gericht een zo breed mogelijk maatschappelijk draagvlak te scheppen, waarbij educatie en voorlichting van de doelgroepen inzake bodembeheer wordt gestimuleerd.
```


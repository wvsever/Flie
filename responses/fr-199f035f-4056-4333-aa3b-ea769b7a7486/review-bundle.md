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

## lk-5a99b7e9-c525-4708-b4c2-5822e50b35c8

- inputSha256: `7629af7df4a95b721f7a5787f3906940787838edb246e3c6bac2faefe9a25d76`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-soil-decree-2006/p-3cf7ce39bb70aa31e11f6bfd (cited), flemish-soil-decree-2006/p-2495816450dbced9c5d9e863 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a99b7e9-c525-4708-b4c2-5822e50b35c8","kind":"reference","title":"Soil Decree art. 33 (version from 12 February 2018): enabling power of the Flemish Government to require, by general rule, operators of certain categories of risk installations to carry out an exploratory soil investigation on their own initiative and at their own cost, within a term and then periodically as it sets; the duty itself is in VLAREBO","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-3cf7ce39bb70aa31e11f6bfd","versionId":"1329950","versionStart":"2018-02-12","quote":"De Vlaamse Regering kan bij algemene regel bepalen dat de exploitanten van bepaalde categorieën van risico-inrichtingen binnen een door haar bepaalde termijn en vervolgens periodiek volgens de door haar bepaalde periodiciteit op eigen initiatief en op eigen kosten een oriënterend bodemonderzoek moeten uitvoeren."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May determine by general rule that operators of certain categories of risk installations must carry out an exploratory soil investigation on their own initiative and at their own cost, within a term it sets and then periodically at a frequency it sets.","evidenceIds":["e1"]},"limitations":["No duty on an operator arises from art. 33 alone. The implementing rules are in VLAREBO (flemish-vlarebo-2007): art. 61 (category B risk installations, version from 23 February 2017) is stated in lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a, and art. 62 (category A) in its current version from 6 December 2026 in lk-7f3e39cc-e918-4491-a7e2-f38299378b16; the earlier art. 62 version, which ended on 5 December 2026, is recorded in lk-c00bdeb2-ea83-4b1d-90bb-2209bd34d4ae. Those records, not this one, carry the categories, first terms and periodicity.","Version: art. 33 Codex version 1329950 (from 12 February 2018, no end date); no future version archived. Publisher dates are not a verified effective period.","Construction relevance: a construction company is concerned only if it operates a risk installation of a category designated under VLAREBO in Flanders (for example a depot with fuel storage).","LR5 improvement 2026-12-16: after Opus reviews run-lr5-opus-w17-77f3-a and -b, the record is a reference to the Flemish Government's enabling power (kind reference, actor Flemish Government) instead of an operator obligation, and points to the VLAREBO records that state the operative duty.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-02-12","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 33, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5c36ca44-d80c-413f-8f4a-8fd254859768

- inputSha256: `6365a115b705c8403fa8a4cc1ee05f640795b1af551bb72dc2620221edad12a8`
- dependencyDigests: `{"lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1": "f230355d4b575ef6926b1dda7b0315fd97fa277907fe54f5f8dc27feddf41e28"}`
- passages: flemish-soil-decree-2006/p-57b7c3e74700a3ce3dc6c76c (context), flemish-soil-decree-2006/p-9ac023e6425904203235d8f3 (cited), flemish-soil-decree-2006/p-69ce5045289f876e7699f356 (cited), flemish-soil-decree-2006/p-f80d129330c5a1eba447b446 (context), flemish-soil-decree-2006/p-3e1e67f8a595e9e6ed4652cf (context), flemish-soil-decree-2006/p-f94e5b10442cf446831f0690 (cited), flemish-soil-decree-2006/p-c755b3cabfb0f7fb15bca131 (context), flemish-dabm-decree-1995/p-158ffac758f2021ea0457270 (context), flemish-dabm-decree-1995/p-7fdb0fe928b1eb219d2a4d52 (cited), flemish-dabm-decree-1995/p-c5e8ab9f5bd6ce124bed1b2d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c36ca44-d80c-413f-8f4a-8fd254859768","kind":"obligation","title":"Soil Decree art. 47ter, § 2, last sentence, with DABM art. 4.4.5, § 2 (versions from 1 December 2025): where the soil remediation project includes activities that require a project-MER (art. 47ter, § 1), the soil remediation project must in any case contain the data DABM art. 4.4.5, § 2 requires of a project-MER","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-9ac023e6425904203235d8f3","versionId":"1514081","versionStart":"2025-12-01","quote":"§ 1. Als het bodemsaneringsproject activiteiten omvat waarvoor met toepassing van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of op basis van de beslissing van de OVAM, vermeld in artikel 47bis, § 3, een project-MER moet worden opgesteld"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-69ce5045289f876e7699f356","versionId":"1514081","versionStart":"2025-12-01","quote":"In ieder geval worden in het bodemsaneringsproject de gegevens opgenomen, vermeld in artikel 4.4.5, §2, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-f94e5b10442cf446831f0690","versionId":"1535204","versionStart":"2025-12-01","quote":"§ 3. Op basis van de project-m.e.r.-screening neemt de OVAM een beslissing of een project-MER moet worden opgesteld. De OVAM neemt die beslissing op het ogenblik van en als onderdeel van de beslissing van de ontvankelijkheid en volledigheid van het bodemsaneringsproject."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-7fdb0fe928b1eb219d2a4d52","versionStart":"2025-12-01","quote":"§2. Het project-MER bevat ten minste al de volgende gegevens:\n1° een beschrijving van het project met informatie over de locatie, het ontwerp, de omvang en andere relevante kenmerken van het project;\n2° de gemotiveerde scoping; hierbij wordt rekening gehouden met de bepalingen van hoofdstuk 2, afdeling 2, van deze titel;\n3° een beschrijving van de mogelijk aanzienlijke milieueffecten van het project;\n4° een beschrijving van de kenmerken van het project of de geplande maatregelen om de mogelijk aanzienlijke nadelige milieueffecten te vermij-den, te voorkomen of te beperken en, als dat mogelijk is, te compenseren;\n5° een beschrijving van de redelijke alternatieven die de initiatiefnemer heeft onderzocht en die, onder meer rekening houdend met het doel en de geogra-fische werkingssfeer van het project, relevant zijn voor het project en de specifieke kenmerken ervan, met opgave van de belangrijkste motieven voor de gekozen optie, in het licht van de milieueffecten van het project;\n6° een niet-technische samenvatting van de gegevens, vermeld in punt 1° tot en met 5°;\n7° alle aanvullende informatie als vermeld in bijlage II, die bij dit decreet is gevoegd, die van belang is voor de specifieke kenmerken van een bepaald project of projecttype en voor de milieuaspecten die daardoor kunnen worden beïnvloed."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-7fdb0fe928b1eb219d2a4d52","versionStart":"2025-12-01","quote":"Het project-MER bevat de informatie die redelijkerwijze mag worden vereist om tot een gemotiveerde conclusie over de aanzienlijke milieueffecten van het voorgenomen project te komen. In het project-MER wordt rekening gehouden met:\n1° de bestaande kennis en beoordelingsmethoden;\n2° de inhoud en het detailleringsniveau van het project."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-9ac023e6425904203235d8f3","versionId":"1514081","versionStart":"2025-12-01","quote":"met dien verstande dat \"initiatiefnemer\" gelezen moet worden als \"de persoon die tot bodemsanering overgaat\"."}],"actor":{"text":"Person undertaking soil remediation who draws up and notifies the soil remediation project. The last sentence of art. 47ter, § 2 is passive and names no actor; § 1 reads 'initiatiefnemer' in the applicable DABM provisions as 'the person undertaking soil remediation'.","evidenceIds":["e2","e6"]},"action":{"text":"Includes in the soil remediation project at least the data of DABM art. 4.4.5, § 2: (1) a description of the project with information on its location, design, size and other relevant features; (2) the reasoned scoping; (3) a description of the likely significant environmental effects; (4) a description of the project features or planned measures to avoid, prevent or reduce and, where possible, offset likely significant adverse effects; (5) a description of the reasonable alternatives studied, with the main reasons for the option chosen in the light of the environmental effects; (6) a non-technical summary of (1) to (5); (7) the additional information of DABM annex II relevant to the specific features of the project or project type and the environmental aspects likely to be affected. The information is what may reasonably be required to reach a reasoned conclusion on the significant environmental effects, taking account of existing knowledge and assessment methods and of the content and level of detail of the project.","evidenceIds":["e2","e4","e5"]},"conditions":[{"text":"Only in the case of art. 47ter, § 1: the soil remediation project includes activities for which a project-MER must be drawn up under the DABM decree of 5 April 1995 or on the basis of OVAM's decision under art. 47bis, § 3 (taken on the project-m.e.r. screening as part of the decision on admissibility and completeness). A screening decision that no project-MER is needed does not trigger this rule.","evidenceIds":["e1","e2","e3"]}],"limitations":["Versions read: Soil Decree art. 47ter (Codex version 1514081, from 1 December 2025, no future version archived), art. 47bis, § 3 (version 1535204, from 1 December 2025) and DABM art. 4.4.5, § 2 (archived consolidated text, heading 'vanaf 2025-12-01'); the publisher dates are not a verified effective period.","DABM annex II and the further rules the Flemish Government may set on the content of the project-MER (DABM art. 4.4.5, § 2, last sentence) were not read; their content stays unknown. Under art. 47ter, § 1 the Soil Decree's own provisions apply instead of DABM arts. 4.4.3, 4.4.5, § 2, 4.4.7, 4.4.9 and 4.5.1, so the DABM content list reaches the soil remediation project through this sentence, not through DABM art. 4.4.5 itself; who must draw up the data (for example whether an accredited MER coordinator is required) is not settled by this record.","Under art. 47bis, § 3, OVAM's decision that a project-MER must be drawn up makes the soil remediation project incomplete by operation of law (stated in lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1). The optional pre-notification advice request is stated in lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f.","LR5 improvement 2026-12-16: split from the compound record lk-0b160003-b110-4e16-8016-000000004dbe (see the reviews named in lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f); this successor states the mandatory content rule with its art. 47ter, § 1 condition and lists the DABM art. 4.4.5, § 2 data. Quotations re-checked against the archived texts.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a project, site or person is covered, nor that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-b110-4e16-8016-000000004dbe","evidenceIds":["e2"],"note":"Atomic successor: the mandatory project content rule (art. 47ter, § 2, last sentence, with DABM art. 4.4.5, § 2)."},{"type":"DEPENDS_ON","target":"lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1","evidenceIds":["e1","e3"],"note":"Art. 47ter, § 1 makes the rule depend on a project-MER being required under the DABM or by OVAM's screening decision under art. 47bis, § 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 47ter, Art. 47bis, Art. 4.4.5, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5cb88882-2df7-42b3-8e1d-ce7047ed7bcc

- inputSha256: `a72cb25f272cc11f646deee6540c29eba9485a88a5baa2932554351ff9edd6b7`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-e032c4aef3e1b9ef8840276a (context), flemish-soil-decree-2006/p-838e7792a7b6dce379f67010 (cited), flemish-soil-decree-2006/p-ef0051f0d7b850823cc265a5 (context), flemish-soil-decree-2006/p-46c98ec1337abdfae22706c7 (cited), flemish-soil-decree-2006/p-10863f37cfd27c2962b447d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5cb88882-2df7-42b3-8e1d-ce7047ed7bcc","kind":"obligation","title":"OVAM access order for soil investigation or remediation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-838e7792a7b6dce379f67010","versionId":"1083151","versionStart":"2008-06-01","quote":"§ 1. De OVAM is bevoegd om de eigenaars en de gebruikers van gronden waar een oriënterend bodemonderzoek, site-onderzoek, beschrijvend bodemonderzoek, waterbodemonderzoek, bodemsanering of de andere maatregelen, vermeld in hoofdstuk VI van titel III, moeten worden uitgevoerd, het bevel te geven om de door de OVAM aangewezen personen op deze gronden toe te laten zodat ze ter plaatse de nodige verrichtingen kunnen doen. Bij de uitvoering van hun opdracht kunnen de personeelsleden van de OVAM de bijstand van de lokale en federale politie vorderen."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-46c98ec1337abdfae22706c7","versionId":"1083151","versionStart":"2008-06-01","quote":"kunnen de door OVAM aangewezen personeelsleden en de bodemsaneringsdeskundigen of de personen die onder hun leiding of toezicht staan, delen of aanhorigheden van woonge-legenheden betreden mits voorafgaande schriftelijke machtiging door de voorzitter van de rechtbank van eerste aanleg."}],"actor":{"text":"Owners and users of land subject to specified investigations, remediation or measures","evidenceIds":["e1"]},"action":{"text":"When OVAM issues an access order under art. 171 §1, admit the persons designated by OVAM to the land so that they can perform the necessary operations.","evidenceIds":["e1"]},"conditions":[{"text":"The addressee is an owner or user of land where a preliminary, site, descriptive or water-bottom investigation, remediation, or other Title III Chapter VI measures must be carried out, and OVAM has issued the order.","evidenceIds":["e1"]}],"exceptions":[{"text":"Entry into parts or appurtenances of dwellings under §3 by designated staff, soil-remediation experts or people under their direction or supervision requires prior written authorization by the president of the court of first instance.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 171. (Codex version 1083151; publisher start 2008-06-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","2026-12-14 targeted correction: distinguishes OVAM's discretionary power from the addressee's conditional access duty. Not a general right to enter homes or a duty for every construction contractor. Separate consequences for non-compliance under arts. 156–157 and 172 require their own linked assessment."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 171, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6475a303-f2db-416e-9f2a-b31601655d25

- inputSha256: `6711936888061bc1975fd597279acedf9305f66a17a65188e62e7d6892d93250`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-6b82063272e8429464dca946 (context), flemish-soil-decree-2006/p-1cc6f670adecf049a59f2ce5 (cited), flemish-soil-decree-2006/p-92dd74a43c0e9dfe587778da (cited), flemish-soil-decree-2006/p-cfc966c107c479403edefab8 (context), flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (context), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (cited), flemish-soil-decree-2006/p-a31db5d01b7746f20ac2ad78 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6475a303-f2db-416e-9f2a-b31601655d25","kind":"obligation","title":"Risk land transfer preliminary soil investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-1cc6f670adecf049a59f2ce5","versionId":"1451112","versionStart":"2022-07-18","quote":"§ 1. Risicogronden kunnen slechts overgedragen worden als er vooraf een orienterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-1cc6f670adecf049a59f2ce5","versionId":"1451112","versionStart":"2022-07-18","quote":"In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek. Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-1cc6f670adecf049a59f2ce5","versionId":"1451112","versionStart":"2022-07-18","quote":"De eigenaar van de risicogrond die een vrijstelling van de bodemonderzoeksplicht, vermeld in artikel 31, § 1, heeft verkregen, is van rechtswege vrijgesteld van de onderzoeksplicht, vermeld in het eerste lid en artikel 29, als sedert de vrijstellingsbeslissing op de risicogrond geen risico-inrichtingen zijn geëxploiteerd."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-92dd74a43c0e9dfe587778da","versionId":"1451112","versionStart":"2022-07-18","quote":"§ 2. Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-743fb1bd6d5a1f144d8aee4c","versionId":"1510478","versionStart":"2024-07-20","quote":"In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan."}],"actor":{"text":"Person designated by Soil Decree Article 29 or 30, as applicable","evidenceIds":["e4"]},"action":{"text":"Ensure an exploratory soil investigation is conducted and the report delivered to OVAM; the investigation is initiated and paid for by the person designated in Article 29 or 30.","evidenceIds":["e1","e4"]},"conditions":[{"text":"A transfer of risk land is planned.","evidenceIds":["e1"]}],"exceptions":[{"text":"For a private unit within the specified co-ownership regimes, apply Article 30; if it requires no investigation, Articles 104–115 do not apply to that transfer.","evidenceIds":["e2"]},{"text":"An owner with an Article 31 paragraph 1 exemption is exempt by operation of law if no risk installations have been operated on the risk land since the exemption decision.","evidenceIds":["e3"]},{"text":"Municipal mergers under Article 102bis may defer the preceding requirements under Articles 102–115; subsequent obligations remain.","evidenceIds":["e5"]}],"timing":[{"text":"Unless an applicable exemption or derogation applies, complete investigation and submit the report before transfer.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 102. (Codex version 1451112; publisher start 2022-07-18T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","Determine the exact responsible person under Articles 29 and 30 and check VLAREBO implementing provisions, including when a previous investigation remains usable. Article 102bis subsequent obligations and other special regimes require separate checking."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 102bis, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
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

## lk-72091937-3ef4-45f1-9fcf-0bc16e583df8

- inputSha256: `69c9efb55a9ecae65f43b33623a284ba7c05cf18b702e095a45dc204c15216e4`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (context), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (cited), flemish-soil-decree-2006/p-6b82063272e8429464dca946 (context), flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72091937-3ef4-45f1-9fcf-0bc16e583df8","kind":"exception","title":"Co-ownership private unit transfer soil investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-7c94da8cc001eb7a90ac2eec","versionId":"1451110","versionStart":"2022-07-18","quote":"In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd:"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-7c94da8cc001eb7a90ac2eec","versionId":"1451110","versionStart":"2022-07-18","quote":"1° in dat privatieve deel is of was een risico-inrichting gevestigd;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-7c94da8cc001eb7a90ac2eec","versionId":"1451110","versionStart":"2022-07-18","quote":"2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-7c94da8cc001eb7a90ac2eec","versionId":"1451110","versionStart":"2022-07-18","quote":"Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of desgevallend de gemandateerde."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;\n2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"In de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :\na) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;\nb) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;\n2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;\n3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;\n4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024."}],"actor":{"text":"Transferor or authorized representative of a covered private unit","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"For a covered transfer, the preliminary investigation obligation under art. 30 arises only when either specified risk-installation trigger applies; the transferor or where applicable the mandated representative initiates and pays for the investigation. Determine separately whether a new investigation is required.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Transfer of a private part of an immovable good subject to compulsory co-ownership under Civil Code art. 3.84 or covered by arts. 3.78–3.83.","evidenceIds":["e1"]},{"text":"A risk installation is or was located in the private unit, OR is or was located in common parts and exclusively intended for that private unit.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Under VLAREBO art. 64 §1, no new preliminary study is required if no risk installation was established on the land to be investigated since the most recent report was signed, or if one was established but that signing was less than one year before transfer; the overrides below must also be checked.","evidenceIds":["e5"]},{"text":"A new study is nevertheless required for spatial-description mismatch unless the land is wholly within the previously studied area or consists of studied land plus land with no present or former risk installation; changed planning destination with a lower remediation standard; a damage incident after the report was signed; or a risk installation referred to in art. 21 first paragraph 3° before the most recent report, unless that study dates after 12 February 2024.","evidenceIds":["e6"]}],"limitations":["Draft reading of archived Article 30. (Codex version 1451110; publisher start 2022-07-18T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","2026-12-14 targeted correction: art. 30 determines whether the transfer investigation requirement applies; VLAREBO art. 64 §1 separately determines whether an existing study suffices. Other soil certificate, transfer, investigation and remediation duties are not waived by this provision. Civil Code category applicability and the detailed VLAREBO art. 21 risk classification need case-specific verification."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 64, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1

- inputSha256: `f230355d4b575ef6926b1dda7b0315fd97fa277907fe54f5f8dc27feddf41e28`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-3e1e67f8a595e9e6ed4652cf (context), flemish-soil-decree-2006/p-f94e5b10442cf446831f0690 (cited), flemish-soil-decree-2006/p-c755b3cabfb0f7fb15bca131 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1","kind":"reference","title":"OVAM environmental screening decision and completeness","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-f94e5b10442cf446831f0690","versionId":"1535204","versionStart":"2025-12-01","quote":"§ 3. Op basis van de project-m.e.r.-screening neemt de OVAM een beslissing of een project-MER moet worden opgesteld. De OVAM neemt die beslissing op het ogenblik van en als onderdeel van de beslissing van de ontvankelijkheid en volledigheid van het bodemsaneringsproject. De beslissing of al dan niet een project-MER moet worden opgesteld, wordt ter beschikking gesteld van het publiek."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-f94e5b10442cf446831f0690","versionId":"1535204","versionStart":"2025-12-01","quote":"De beslissing dat een project-MER moet worden opgesteld, heeft van rechtswege de onvolledigheid van het bodemsaneringsproject tot gevolg."}],"actor":{"text":"OVAM and remediation project applicant","evidenceIds":["e1","e2"]},"action":{"text":"OVAM decides whether project-MER is needed as part of admissibility and completeness decision and publishes decision; requirement for project-MER renders remediation project incomplete by operation of law.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 47bis. (Codex version 1535204; publisher start 2025-12-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 47bis, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd

- inputSha256: `42605c3342c424035cbf84a7bd7e9777c5c6488a9223043f760367c5caaf0d55`
- dependencyDigests: `{"lk-6475a303-f2db-416e-9f2a-b31601655d25": "6711936888061bc1975fd597279acedf9305f66a17a65188e62e7d6892d93250"}`
- passages: flemish-soil-decree-2006/p-292473e84b99ea6b00d6bbdc (context), flemish-soil-decree-2006/p-d6126be75542f236d9435a1b (cited), flemish-soil-decree-2006/p-8e87edcaca29d0bd705325a2 (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd","kind":"exception","title":"OVAM may exempt the transfer of risk land forming part of a site from the preliminary soil investigation duty of Soil Decree arts. 29, 30 and 102 § 1 (art. 145, second paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-d6126be75542f236d9435a1b","versionId":"1248672","versionStart":"2015-01-01","quote":"Voor de overdracht van de risicogronden die van de site deel uitmaken, kan de OVAM vrijstelling verlenen van de onderzoeksplicht, vermeld in artikel 29, 30 en 102, § 1."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"15° site : verzameling van verontreinigde gronden of potentieel verontreinigde gronden, vastgesteld krachtens dit decreet;"}],"actor":{"text":"OVAM (discretionary power); benefits the transferor of risk land that forms part of a site established under the Soil Decree.","evidenceIds":["e1","e3"]},"action":{"text":"May grant an exemption from the duty to carry out a preliminary soil investigation (orienterend bodemonderzoek) set out in arts. 29, 30 and 102 § 1 for the transfer of risk land forming part of the site.","evidenceIds":["e1"]},"conditions":[{"text":"The land is risk land (land on which a risk installation is or was established, art. 2, 13°) and forms part of a site established under the decree (art. 2, 15°).","evidenceIds":["e1","e2","e3"]}],"limitations":["Split in LR5 from lk-a6a7c726-645c-43cf-9634-cce1de659fbb; passages: p-d6126be75542f236d9435a1b, p-91b257234afbfd0f06fd8b1a.","Text read in the archived Codex Vlaanderen consolidation of the Flemish Soil Decree of 27 October 2006 (flemish-soil-decree-2006): art. 145, version 1248672, publisher start 2015-01-01 and no end date, sits in Title III, Chapter XIV (Sites), Section IV 'Site versus grond', which the Codex heading says was replaced by the decree of 28 March 2014, art. 82, in force 1 January 2015. The archive holds no later or future version of art. 145; art. 2 is read in version 1505113 (from 2024-06-22). Force on 16 December 2026 was not verified against the Belgian Official Gazette.","The exemption is discretionary ('kan'), not automatic; without an OVAM decision the investigation duty of arts. 29, 30 and 102 § 1 applies. The archived text sets no criteria, form or procedure for the exemption decision; these stay unknown. The other transfer obligations of arts. 103 to 115 are not named in art. 145 and are not covered by this record.","Relevance to Flie: indirect; a construction company is concerned only where it transfers risk land within an established site.","LR5 improvement 2026-12-16: split from the compound record lk-a6a7c726-645c-43cf-9634-cce1de659fbb, which two blind Opus initial reviews (run-lr5-opus-w17-8aab-a and -b, package lp-8aabdf49b53481d5791803dd) found joined the non-suspension rule of art. 145, first paragraph, and the OVAM exemption power of its second paragraph, whose wording the original did not quote; this record states the OVAM exemption power of the second paragraph, now quoted. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a6a7c726-645c-43cf-9634-cce1de659fbb","evidenceIds":["e1"],"note":"Atomic successor: art. 145, second paragraph (OVAM exemption from the investigation duty for site risk land)."},{"type":"EXCEPTION_TO","target":"lk-6475a303-f2db-416e-9f2a-b31601655d25","evidenceIds":["e1"],"note":"Art. 145, second paragraph, lets OVAM exempt transfers of site risk land from the art. 102 § 1 investigation duty stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f

- inputSha256: `2d504f15f2bd94d944912b4d5cdc542e2dee33f969856611ee820a64432cd08e`
- dependencyDigests: `{"lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1": "f230355d4b575ef6926b1dda7b0315fd97fa277907fe54f5f8dc27feddf41e28"}`
- passages: flemish-soil-decree-2006/p-57b7c3e74700a3ce3dc6c76c (context), flemish-soil-decree-2006/p-9ac023e6425904203235d8f3 (cited), flemish-soil-decree-2006/p-69ce5045289f876e7699f356 (cited), flemish-soil-decree-2006/p-f80d129330c5a1eba447b446 (context), flemish-soil-decree-2006/p-3e1e67f8a595e9e6ed4652cf (context), flemish-soil-decree-2006/p-f94e5b10442cf446831f0690 (cited), flemish-soil-decree-2006/p-c755b3cabfb0f7fb15bca131 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f","kind":"reference","title":"Soil Decree art. 47ter, § 2, first to third sentences (version from 1 December 2025): where the soil remediation project includes activities that require a project-MER (art. 47ter, § 1), the person undertaking soil remediation may, before notifying the project, ask OVAM for advice on the data the project must contain; OVAM consults that person and the bodies designated by the Flemish Government before advising and may still ask for more information afterwards","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-9ac023e6425904203235d8f3","versionId":"1514081","versionStart":"2025-12-01","quote":"§ 1. Als het bodemsaneringsproject activiteiten omvat waarvoor met toepassing van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of op basis van de beslissing van de OVAM, vermeld in artikel 47bis, § 3, een project-MER moet worden opgesteld"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-69ce5045289f876e7699f356","versionId":"1514081","versionStart":"2025-12-01","quote":"§ 2. In het geval, vermeld in paragraaf 1, kan de persoon die tot bodemsanering overgaat voor hij het bodemsaneringsproject betekent, de OVAM verzoeken een advies uit te brengen over de inhoud van de gegevens die het bodemsaneringsproject als gevolg daarvan moet bevatten. De OVAM raadpleegt in dat verband de persoon die tot bodemsanering overgaat en de instanties die de Vlaamse Regering heeft aangewezen voor ze haar advies uitbrengt. Het feit dat de OVAM een advies heeft uitgebracht belet niet dat ze vervolgens om meer informatie kan verzoeken."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-f94e5b10442cf446831f0690","versionId":"1535204","versionStart":"2025-12-01","quote":"§ 3. Op basis van de project-m.e.r.-screening neemt de OVAM een beslissing of een project-MER moet worden opgesteld. De OVAM neemt die beslissing op het ogenblik van en als onderdeel van de beslissing van de ontvankelijkheid en volledigheid van het bodemsaneringsproject."}],"actor":{"text":"Person undertaking soil remediation (de persoon die tot bodemsanering overgaat), who may make the request; OVAM, which consults before advising.","evidenceIds":["e2"]},"action":{"text":"May, before notifying (betekenen) the soil remediation project, ask OVAM to give advice on the content of the data the project must contain because of the project-MER requirement. Before giving its advice OVAM consults the person undertaking soil remediation and the bodies designated by the Flemish Government; having given advice does not prevent OVAM from later asking for more information. The request is optional ('kan').","evidenceIds":["e2"]},"conditions":[{"text":"Only in the case of art. 47ter, § 1: the soil remediation project includes activities for which a project-MER must be drawn up under the DABM decree of 5 April 1995 or on the basis of OVAM's decision under art. 47bis, § 3 (taken on the project-m.e.r. screening, at the time of and as part of the decision on the admissibility and completeness of the soil remediation project).","evidenceIds":["e1","e3"]}],"limitations":["Versions read: Soil Decree art. 47ter (Codex version 1514081, from 1 December 2025, no end date and no future version archived) and art. 47bis, § 3 (version 1535204, from 1 December 2025); the publisher dates are not a verified effective period.","Art. 47ter, § 2 sets no deadline for the request or for OVAM's advice; which bodies the Flemish Government designated, and any procedural rules for the advice, are in implementing rules not read here and stay unknown.","Where art. 47ter, § 1 applies, the Soil Decree's own provisions apply instead of DABM arts. 4.4.3, 4.4.5, § 2, 4.4.7, 4.4.9 and 4.5.1; the separate rule that the project must in any case contain the DABM art. 4.4.5, § 2 data is stated in lk-5c36ca44-d80c-413f-8f4a-8fd254859768. OVAM's screening decision is stated in lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1.","Art. 82septies, § 2 applies arts. 47bis and 47ter correspondingly to the heating-oil-tank-related soil investigation of the Fund; that application is not covered here.","LR5 improvement 2026-12-16: split from the compound record lk-0b160003-b110-4e16-8016-000000004dbe, which blind Opus initial reviews (run-lr5-opus-w17-c435-a and -b, package lp-c4356445764699edc1af3324) and GPT-6.2 review chatgpt-p1-016-20261213-1923 found joined an optional advice procedure with a mandatory content rule and omitted the art. 47ter, § 1 trigger; this successor states the optional advice procedure with its § 1 condition. Quotations re-checked against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a project, site or person is covered, nor that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-b110-4e16-8016-000000004dbe","evidenceIds":["e2"],"note":"Atomic successor: the optional pre-notification advice request to OVAM (art. 47ter, § 2, first to third sentences)."},{"type":"DEPENDS_ON","target":"lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1","evidenceIds":["e1","e3"],"note":"Art. 47ter, § 1 makes the rule depend on a project-MER being required under the DABM or by OVAM's screening decision under art. 47bis, § 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 47ter, Art. 47bis, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-soil-decree-2006 p-9b269763a12d276b4dec9e91 (context by lk-5a99b7e9-c525-4708-b4c2-5822e50b35c8)

```text
§ 4. Als de eigenaar van de risicogrond vrijstelling van de bodemonderzoeksplicht heeft verkregen, gaat die vrijstelling op het moment van de overdracht van de grond van rechtswege over op de verwerver als die de risico-inrichtingen niet zelf heeft geëxploiteerd op de grond.
```

### flemish-soil-decree-2006 p-3cf7ce39bb70aa31e11f6bfd (cited by lk-5a99b7e9-c525-4708-b4c2-5822e50b35c8)

```text
De Vlaamse Regering kan bij algemene regel bepalen dat de exploitanten van bepaalde categorieën van risico-inrichtingen binnen een door haar bepaalde termijn en vervolgens periodiek volgens de door haar bepaalde periodiciteit op eigen initiatief en op eigen kosten een oriënterend bodemonderzoek moeten uitvoeren.
```

### flemish-soil-decree-2006 p-2495816450dbced9c5d9e863 (context by lk-5a99b7e9-c525-4708-b4c2-5822e50b35c8)

```text
§ 1. Een beschrijvend bodemonderzoek wordt uitgevoerd om de ernst van de bodemverontreiniging vast te stellen. Het beoogt een beschrijving te geven van de soort, de aard, de hoeveelheid, de concentratie, de oorsprong en de omvang van de verontreinigende stoffen of organismen, de mogelijkheid op verspreiding ervan en het gevaar op blootstelling eraan van mensen, planten en dieren en van het grond- en oppervlaktewater.
Daarnaast kunnen in een beschrijvend bodemonderzoek gegevens worden opgenomen met betrekking tot de inschatting van het gevaar op blootstelling aan de bodemverontreiniging van mensen, planten en dieren en van het grond- en oppervlaktewater bij een potentieel andere bestemming.
```

### flemish-soil-decree-2006 p-57b7c3e74700a3ce3dc6c76c (context by lk-5c36ca44-d80c-413f-8f4a-8fd254859768, lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f)

```text
§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 104 heeft plaatsgevonden.
```

### flemish-soil-decree-2006 p-9ac023e6425904203235d8f3 (cited by lk-5c36ca44-d80c-413f-8f4a-8fd254859768, lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f)

```text
§ 1. Als het bodemsaneringsproject activiteiten omvat waarvoor met toepassing van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of op basis van de beslissing van de OVAM, vermeld in artikel 47bis, § 3, een project-MER moet worden opgesteld, gelden, in afwijking van artikel 4.4.3, 4.4.5, §2, artikel 4.4.7, 4.4.9 en 4.5.1 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, de bepalingen, vastgesteld bij en krachtens dit decreet, en zijn artikel 4.3.3, §5 en §6, artikel 4.3.6, §1, en artikel 4.4.3, §6, van het voormelde decreet van overeenkomstige toepassing, met dien verstande dat "initiatiefnemer" gelezen moet worden als "de persoon die tot bodemsanering overgaat".
```

### flemish-soil-decree-2006 p-69ce5045289f876e7699f356 (cited by lk-5c36ca44-d80c-413f-8f4a-8fd254859768, lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f)

```text
§ 2. In het geval, vermeld in paragraaf 1, kan de persoon die tot bodemsanering overgaat voor hij het bodemsaneringsproject betekent, de OVAM verzoeken een advies uit te brengen over de inhoud van de gegevens die het bodemsaneringsproject als gevolg daarvan moet bevatten. De OVAM raadpleegt in dat verband de persoon die tot bodemsanering overgaat en de instanties die de Vlaamse Regering heeft aangewezen voor ze haar advies uitbrengt. Het feit dat de OVAM een advies heeft uitgebracht belet niet dat ze vervolgens om meer informatie kan verzoeken.
In ieder geval worden in het bodemsaneringsproject de gegevens opgenomen, vermeld in artikel 4.4.5, §2, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-soil-decree-2006 p-f80d129330c5a1eba447b446 (context by lk-5c36ca44-d80c-413f-8f4a-8fd254859768, lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f)

```text
§ 1. Na afloop van het openbaar onderzoek en na ontvangst van de adviezen, vermeld in artikel 49, en uiterlijk negentig dagen na ontvangst van het ontvankelijk en volledig bodemsaneringsproject, spreekt de OVAM zich uit over de conformiteit van het bodemsaneringsproject met de bepalingen van dit decreet. De OVAM legt aanvullingen op of wijzigingen aan het bodemsaneringsproject op, of levert een conformiteitsattest af.
```

### flemish-soil-decree-2006 p-3e1e67f8a595e9e6ed4652cf (context by lk-5c36ca44-d80c-413f-8f4a-8fd254859768, lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1, lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f)

```text
§ 2. In het geval, vermeld in paragraaf 1, wordt in het bodemsaneringsproject een project- m.e.r.-screening opgenomen waarin voor de voorgenomen activiteiten, vermeld in paragraaf 1, wordt aangegeven of er al dan niet aanzienlijke effecten voor mens en milieu te verwachten zijn. De inhoud van de project-m.e.r.-screening wordt nader geregeld in de standaardprocedure voor het bodemsaneringsproject.
```

### flemish-soil-decree-2006 p-f94e5b10442cf446831f0690 (cited by lk-5c36ca44-d80c-413f-8f4a-8fd254859768, lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1, lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f)

```text
§ 3. Op basis van de project-m.e.r.-screening neemt de OVAM een beslissing of een project-MER moet worden opgesteld. De OVAM neemt die beslissing op het ogenblik van en als onderdeel van de beslissing van de ontvankelijkheid en volledigheid van het bodemsaneringsproject. De beslissing of al dan niet een project-MER moet worden opgesteld, wordt ter beschikking gesteld van het publiek.
Als besloten wordt dat een project-MER moet worden opgesteld, bevat de beslissing van de OVAM, vermeld in het eerste lid, de belangrijkste redenen waarom een project-MER moet worden opgesteld, waarbij verwezen wordt naar de relevante criteria, vermeld in bijlage I bij het decreet van 5 april 1995 houdende algemene bepalingen inzake het milieubeleid.
Als besloten wordt dat er geen project-MER hoeft te worden opgesteld, bevat de beslissing van de OVAM de belangrijkste redenen waarom er geen project-MER hoeft te worden opgesteld, waarbij verwezen wordt naar de relevante criteria, vermeld in bijlage I bij het voormelde decreet, en, als de exploitant die heeft voorgesteld, de kenmerken van het project of de geplande maatregelen om te vermijden of te voorkomen wat anders wellicht aanzienlijke nadelige milieueffecten zouden zijn geweest.
De OVAM houdt bij de beslissing, vermeld in het eerste lid, als dat relevant is, rekening met de resultaten van voorafgaande controles die zijn verricht of beoordelingen van de effecten op het milieu die zijn gemaakt met toepassing van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake het milieubeleid of met toepassing van andere gewestelijke of federale regelgeving.
Er hoeft geen project-MER te worden opgesteld als de OVAM van oordeel is dat een toetsing aan de criteria, vermeld in bijlage I van het voormelde decreet, uitwijst dat het voorgenomen project geen aanzienlijke gevolgen kan hebben voor het milieu en een project-MER redelijkerwijze geen nieuwe of bijkomende gegevens over aanzienlijke milieueffecten kan bevatten.
De beslissing dat een project-MER moet worden opgesteld, heeft van rechtswege de onvolledigheid van het bodemsaneringsproject tot gevolg.
```

### flemish-soil-decree-2006 p-c755b3cabfb0f7fb15bca131 (context by lk-5c36ca44-d80c-413f-8f4a-8fd254859768, lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1, lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f)

```text
§ 1. Het bodembeleid is het beleid gericht op een duurzaam bodembeheer waarbij tegemoet gekomen wordt aan de behoeften van de huidige generaties zonder de mogelijkheden van toekomstige generaties om aan hun behoeften te voldoen in gedrang te brengen. Daarvoor dient het beleid de kwaliteit van de bodem door bodemsanering en bodembescherming te verzekeren, te behouden en te herstellen, zodat onze bodems in de toekomst nog zoveel mogelijk functies kunnen uitoefenen en er nog verschillende types landgebruik mogelijk blijven. Tevens is het bodembeleid er op gericht een zo breed mogelijk maatschappelijk draagvlak te scheppen, waarbij educatie en voorlichting van de doelgroepen inzake bodembeheer wordt gestimuleerd.
```

### flemish-dabm-decree-1995 p-158ffac758f2021ea0457270 (context by lk-5c36ca44-d80c-413f-8f4a-8fd254859768)

```text
§1. Bij de milieubeoordeling van een project worden de directe en indirecte aanzienlijke effecten van een project per geval op passende wijze geïdentificeerd, beschreven en beoordeeld op de volgende factoren:
1° de bevolking en de menselijke gezondheid;
2° de biodiversiteit, met bijzondere aandacht voor de beschermde soorten en habitats, vermeld in bijlage I tot en met IV van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
3° land, bodem, water, lucht en klimaat;
4° materiële goederen, het cultureel erfgoed en het landschap;
5° de samenhang tussen de factoren, vermeld in punt 1° tot en met 4°.
De effecten op de factoren, vermeld in het eerste lid, omvatten de verwachte effecten die voortvloeien uit de kwetsbaarheid van het project voor risico's op zware ongevallen en/of rampen die relevant zijn voor het project in kwestie.
```

### flemish-dabm-decree-1995 p-7fdb0fe928b1eb219d2a4d52 (cited by lk-5c36ca44-d80c-413f-8f4a-8fd254859768)

```text
§2. Het project-MER bevat ten minste al de volgende gegevens:
1° een beschrijving van het project met informatie over de locatie, het ontwerp, de omvang en andere relevante kenmerken van het project;
2° de gemotiveerde scoping; hierbij wordt rekening gehouden met de bepalingen van hoofdstuk 2, afdeling 2, van deze titel;
3° een beschrijving van de mogelijk aanzienlijke milieueffecten van het project;
4° een beschrijving van de kenmerken van het project of de geplande maatregelen om de mogelijk aanzienlijke nadelige milieueffecten te vermij-den, te voorkomen of te beperken en, als dat mogelijk is, te compenseren;
5° een beschrijving van de redelijke alternatieven die de initiatiefnemer heeft onderzocht en die, onder meer rekening houdend met het doel en de geogra-fische werkingssfeer van het project, relevant zijn voor het project en de specifieke kenmerken ervan, met opgave van de belangrijkste motieven voor de gekozen optie, in het licht van de milieueffecten van het project;
6° een niet-technische samenvatting van de gegevens, vermeld in punt 1° tot en met 5°;
7° alle aanvullende informatie als vermeld in bijlage II, die bij dit decreet is gevoegd, die van belang is voor de specifieke kenmerken van een bepaald project of projecttype en voor de milieuaspecten die daardoor kunnen worden beïnvloed.
Het project-MER bevat de informatie die redelijkerwijze mag worden vereist om tot een gemotiveerde conclusie over de aanzienlijke milieueffecten van het voorgenomen project te komen. In het project-MER wordt rekening gehouden met:
1° de bestaande kennis en beoordelingsmethoden;
2° de inhoud en het detailleringsniveau van het project.
De Vlaamse Regering kan nadere regels vaststellen over de inhoud van het project-MER.
```

### flemish-dabm-decree-1995 p-c5e8ab9f5bd6ce124bed1b2d (context by lk-5c36ca44-d80c-413f-8f4a-8fd254859768)

```text
ART 4.4.6. (vanaf 2025-12-01)
```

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

### flemish-soil-decree-2006 p-6b82063272e8429464dca946 (context by lk-6475a303-f2db-416e-9f2a-b31601655d25, lk-72091937-3ef4-45f1-9fcf-0bc16e583df8)

```text
In de volgende gevallen moet voor een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek, een oriënterend bodemonderzoek worden uitgevoerd op initiatief en op kosten van de vereniging van mede-eigenaars voor 31 december 2014 :
1° voor de vestiging van de gedwongen mede-eigendom was een risico-inrichting gevestigd op de grond waarop de gedwongen mede-eigendom gevestigd is;
2° in de gemeenschappelijke delen was een risico-inrichting gevestigd die bestemd was ten behoeve van de gedwongen mede-eigendom.
Bij afwezigheid van een vereniging van mede-eigenaars wordt het oriënterend bodemonderzoek uitgevoerd op initiatief en op kosten van de mede-eigenaars.
```

### flemish-soil-decree-2006 p-1cc6f670adecf049a59f2ce5 (cited by lk-6475a303-f2db-416e-9f2a-b31601655d25)

```text
§ 1. Risicogronden kunnen slechts overgedragen worden als er vooraf een orienterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd.
In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek. Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht.
De eigenaar van de risicogrond die een vrijstelling van de bodemonderzoeksplicht, vermeld in artikel 31, § 1, heeft verkregen, is van rechtswege vrijgesteld van de onderzoeksplicht, vermeld in het eerste lid en artikel 29, als sedert de vrijstellingsbeslissing op de risicogrond geen risico-inrichtingen zijn geëxploiteerd.
```

### flemish-soil-decree-2006 p-92dd74a43c0e9dfe587778da (cited by lk-6475a303-f2db-416e-9f2a-b31601655d25)

```text
§ 2. Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30.
```

### flemish-soil-decree-2006 p-cfc966c107c479403edefab8 (context by lk-6475a303-f2db-416e-9f2a-b31601655d25)

```text
§ 1. Bodemsanering is er bij nieuwe bodemverontreiniging op gericht om de richtwaarden voor de bodemkwaliteit te realiseren.
```

### flemish-soil-decree-2006 p-b456f89019a75ff3a172411b (context by lk-6475a303-f2db-416e-9f2a-b31601655d25)

```text
Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1: de gebruiker van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en waarin het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
In afwijking van het eerste lid rust de verplichting tot bodemsanering van rechtswege op de persoon die door de OVAM is aangemaand om een beschrijvend bodemonderzoek uit te voeren als dat bodemonderzoek een ernstige historische bodemverontreiniging tot stand gekomen op de betreffende grond aantoont, met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23. Als de aangemaande persoon conform artikel 23 na het beschrijvend bodemonderzoek vrijstelling van de verplichting tot bodemsanering verkrijgt die van rechtswege op hem rust, herneemt de OVAM haar bevoegdheid, vermeld in het eerste en tweede lid. Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt.
```

### flemish-soil-decree-2006 p-743fb1bd6d5a1f144d8aee4c (cited by lk-6475a303-f2db-416e-9f2a-b31601655d25)

```text
§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan.
De nieuwe gemeente voert de volgende verplichtingen uit na de samenvoeging van de gemeenten:
1° de uitvoering van een oriënterend bodemonderzoek op de overgedragen risicogronden en de indiening van het verslag ervan bij de OVAM. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag ervan wordt bij de OVAM ingediend binnen drie jaar na de datum van de samenvoeging van de gemeenten;
2° als conform artikel 104, §1, of artikel 109, §1, een beschrijvend bodemonderzoek noodzakelijk is: de uitvoering van het beschrijvend bodemonderzoek en de indiening van het verslag ervan bij de OVAM binnen de termijn die de OVAM bepaalt;
3° als conform artikel 104, §2, of artikel 109, §2, bodemsanering noodzakelijk is: de uitvoering van de bodemsanering binnen de termijn die de OVAM bepaalt.
Binnen één jaar na de samenvoeging van de gemeenten maakt de nieuwe gemeente een inventaris op van al haar risicogronden die vallen onder de respectieve verplichtingen, vermeld in het tweede lid, en bezorgt ze de inventaris aan de OVAM.
```

### flemish-soil-decree-2006 p-a31db5d01b7746f20ac2ad78 (context by lk-6475a303-f2db-416e-9f2a-b31601655d25)

```text
§2. Paragraaf 1 is van overeenkomstige toepassing op de overdracht van risicogronden van de openbare centra voor maatschappelijk welzijn van de samengevoegde gemeenten aan het nieuwe openbaar centrum voor maatschappelijk welzijn van de nieuwe gemeente.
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

### flemish-soil-decree-2006 p-efab74f12874401c32b08165 (context by lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd)

```text
...
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (cited by lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd)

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

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (context by lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd)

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


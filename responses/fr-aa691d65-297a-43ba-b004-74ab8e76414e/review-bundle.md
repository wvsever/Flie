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
  "seconds": 14.5,
  "detail": "run by the remote factory executor at 25b18636b17fd0faf6ea5077a192d45f03f72695"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 25b18636b17fd0faf6ea5077a192d45f03f72695"
 }
]
```

## lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7

- inputSha256: `c2d419132e73160935e0e222be956c20478a82eea6ee45e37844a2cb9e152fe7`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (context), programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (cited), programme-act-2006-12-27-fr/p-3cfb19c555473f239bd16bd4 (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 121: compensation for mesothelioma can be fully combined with any other social benefit","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"L'intervention du Fonds amiante en faveur des victimes du mésothéliome est intégralement cumulable avec toute prestation sociale, accordée en vertu d'une législation belge ou étrangère."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"Dit hoofdstuk treedt in werking op 1 april 2007"}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Pays the compensation in full alongside any other social benefit granted under Belgian or foreign legislation.","evidenceIds":["e1"]},"conditions":[{"text":"The victim has mesothelioma.","evidenceIds":["e1"]}],"timing":[{"text":"The chapter entered into force on 1 April 2007.","evidenceIds":["e2"]}],"limitations":["The archived Dutch text says \"elke andere uitkering\" and the archived French text \"toute prestation sociale\". Whether damages paid by a liable party are covered by this paragraph is not stated.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-c76a76de-f1ba-43c6-a357-aa779370d306; this record states only the full combination for mesothelioma (art. 121, first paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c76a76de-f1ba-43c6-a357-aa779370d306","evidenceIds":["e1"],"note":"Atomic successor: the full combination for mesothelioma (art. 121, first paragraph)."}]}
```

## lk-262168ae-d4cf-47a8-8c10-73ed74866923

- inputSha256: `a4273342970b6ec27a2e13dd21d91d9f1d66dec9542993b806977c16550c5bfc`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "c9b0963bc7c70a69d7cd42accb3baf2fb213506693356f2f0c94b6f0c9f8f8c3"}`
- passages: programme-act-2006-12-27-fr/p-658f675f0604877cbfd5d809 (context), programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (cited), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-262168ae-d4cf-47a8-8c10-73ed74866923","kind":"obligation","title":"Programme Act (I) of 27 December 2006, art. 119, § 2: applicants to the Asbestos Fund prove exposure to asbestos in Belgium","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7eb190e7f6197759aa74b6eb","quote":"Les demandeurs doivent apporter la preuve de l'exposition au risque de l'amiante en Belgique."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7eb190e7f6197759aa74b6eb","quote":"Sauf dans le cas où le demandeur est atteint du mésothéliome, la preuve doit être apportée au regard des critères d'exposition au risque de l'amiante ou des critères de diagnostic tels que déterminés par [1 Fedris]1."},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7eb190e7f6197759aa74b6eb","quote":"Le Roi, par arrêté délibéré en Conseil des ministres, et après avis du Comité de gestion, peut, pour l'application du présent chapitre, fixer les critères visés à l'alinéa précédent. Les critères d'exposition peuvent différer suivant le type d'exposition au risque."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"Dit hoofdstuk treedt in werking op 1 april 2007"}],"actor":{"text":"The applicant.","evidenceIds":["e1"]},"action":{"text":"Proves exposure to the asbestos risk in Belgium.","evidenceIds":["e1"]},"conditions":[{"text":"The proof is given against the exposure criteria or the diagnostic criteria set by Fedris.","evidenceIds":["e2"]},{"text":"The King may set these criteria by decree after advice of the management committee. The exposure criteria may differ by type of exposure.","evidenceIds":["e3"]}],"exceptions":[{"text":"An applicant who has mesothelioma does not have to meet the exposure or diagnostic criteria. Exposure in Belgium still has to be proven.","evidenceIds":["e2","e1"]}],"timing":[{"text":"The chapter entered into force on 1 April 2007.","evidenceIds":["e4"]}],"limitations":["The criteria set by Fedris were not read and are UNKNOWN here.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the proof of exposure (art. 119, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the proof of exposure (art. 119, § 2)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"Applies to applicants with a disease of art. 118."}]}
```

## lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769

- inputSha256: `ad52d9614b1159148234810199f848402374f5b704eb5dba7b27f676b0239065`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-964338148644d1b38ef50ff6 (context), flemish-single-desk-premiums-decree-2022-02-04/p-6f4848c2cc4d55170fd4bb4f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-37b28655a808fcbd443e7d0f (context), flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769","kind":"obligation","title":"Flemish single-desk premiums decree of 4 February 2022, art. 3, read with art. 1 (Justel text updated to 20 June 2025): requests for the Flemish renovation allowance (Housing Code decision Book 5, Part 5, Title 3, ch. 1) and the energy premiums of Energy Decision art. 6.4.1/6 can be filed at the single desk from 1 September 2025 with an electronic form and contain among others a detailed list of the works, copies of the invoices and a certificate from the contractor on the works carried out; on simple request the applicant shows the approved plans and the planning permit dated before the works started, and further supporting evidence","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6f4848c2cc4d55170fd4bb4f","quote":"wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"2° een gedetailleerde opsomming van de uitgevoerde werkzaamheden;\n3° een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;\n4° een attest van de aannemer over de uitgevoerde werkzaamheden;"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan."}],"actor":{"text":"The applicant for a Flemish renovation allowance or energy premium (resident, landlord or investor).","evidenceIds":["e3"]},"action":{"text":"Files the request electronically through the single desk with the listed documents, including the contractor's certificate on the works carried out.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The requests are those for the allowance and premiums listed in art. 1, for which art. 1 sets up the single desk.","evidenceIds":["e1"]},{"text":"On simple request the applicant shows the approved plans and planning permit dated before the works, and further evidence of the works.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The archived consolidated text says requests can be filed from 1 September 2025, a date inserted by BVR 2025-05-23/10; the original start date was not read.","evidenceIds":["e3"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","Arts. 1 to 3 are read in the archived Justel consolidation with text updates to 20 June 2025 (art. 3 last amended by BVR 2025-05-23/10, in force 1 July 2025); no later consolidation of this decree is archived, so whether arts. 1 to 3 changed after 20 June 2025 is unknown. The other articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current versions of those decisions were not read here.","Art. 2 (passage p-37b28655a808fcbd443e7d0f) allocates tasks within the single desk: Wonen in Vlaanderen and VEKA handle and process the requests, the electricity distribution system operators or their operating company also take part in handling and processing them, pay out the allowances and premiums and recover wrongly paid ones, and VEKA supervises the operators' tasks (amended by BVR 2023-12-08/12 and BVR 2024-05-03/42). These roles bind the agencies and operators, not the applicant, and are not claimed here.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","For a contractor, the practical point is that clients will ask for a certificate on the works carried out, in a form approved by the agencies (art. 3, last paragraph, not quoted); the form itself was not read.","LR5 improvement 2026-12-23: following the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026), the record is limited to the applicant's filing rule of art. 3 (with art. 1 for which requests are meant); the institutional task allocation of art. 2, which is not a condition of the applicant's duty, moved to a limitation with the operators' part in handling requests added, and the currency note now refers to the 20 June 2025 consolidation.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-single-desk-premiums-decree-2022-02-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-6b377f42-77a7-401e-ba73-9e498a9c79db

- inputSha256: `c9b0963bc7c70a69d7cd42accb3baf2fb213506693356f2f0c94b6f0c9f8f8c3`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27-fr/p-ef9a74e9026a155273a6102d (context), programme-act-2006-12-27-fr/p-658f675f0604877cbfd5d809 (cited), programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context), programme-act-2006-12-27/p-e64b9a7ea280b2fc2c05d056 (context), programme-act-2006-12-27/p-6fdc9ccd29811a01a3e27779 (cited), programme-act-2006-12-27/p-e5b33c7758c2bc53eba3362a (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","kind":"definition","title":"Programme Act (I) of 27 December 2006, art. 118: which asbestos-related diseases give access to compensation from the Asbestos Fund","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"Peuvent prétendre à l'intervention du Fonds amiante, dans les conditions prévues par ou en vertu de la présente loi, les personnes - et les ayants droit de ces personnes - atteintes :"},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"1° de mesothéliome;"},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"2° d'asbestose;"},{"id":"e4","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"4° de cancer du larynx provoqué par l'amiante;"},{"id":"e5","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"5° de cancer du poumon provoqué par l'amiante;"},{"id":"e6","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"6° de cancer de l'ovaire provoqué par l'amiante."},{"id":"e7","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"3° d'autres maladies déterminées par le Roi, par arrêté délibéré en Conseil des ministres, et dont il est démontré qu'elles sont causées de façon déterminante par une exposition à l'amiante."},{"id":"e8","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"En ce qui concerne les maladies visées aux points [2 4° à 6°]2, l'intervention du Fonds amiante suppose une exposition à l'amiante équivalente à celle qui est exigée pour la reconnaissance de ces affections en tant que maladies professionnelles."},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"bedoelde ziekten wordt met het oog op de tegemoetkoming van het Asbestfonds verondersteld dat het slachtoffer op gelijkaardige wijze aan asbest werd blootgesteld als vereist voor de erkenning van deze aandoeningen als beroepsziekten."},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"Dit hoofdstuk treedt in werking op 1 april 2007"},{"id":"e11","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"(1)<L 2019-05-05/07, art. 3, 035; En vigueur : 01-06-2019>"},{"id":"e12","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"(2)<L 2022-06-14/14, art. 2, 043; En vigueur : 19-08-2022>"}],"actor":{"text":"The person who has the disease, or that person's dependants and other entitled persons (ayants droit).","evidenceIds":["e1"]},"action":{"text":"Can claim compensation from the Asbestos Fund.","evidenceIds":["e1"]},"conditions":[{"text":"The person has mesothelioma or asbestosis.","evidenceIds":["e2","e3"]},{"text":"Or the person has cancer of the larynx or of the lung caused by asbestos.","evidenceIds":["e4","e5"]},{"text":"Or the person has ovarian cancer caused by asbestos.","evidenceIds":["e6"]},{"text":"Or the person has another disease designated by the King, which is proven to be decisively caused by exposure to asbestos.","evidenceIds":["e7"]},{"text":"For cancer of the larynx and of the lung, compensation presupposes exposure to asbestos similar to that required to recognise the disease as an occupational disease.","evidenceIds":["e8","e9"]}],"timing":[{"text":"The chapter entered into force on 1 April 2007.","evidenceIds":["e10"]},{"text":"Cancer of the larynx and of the lung were added from 1 June 2019.","evidenceIds":["e11"]},{"text":"Ovarian cancer was added from 19 August 2022.","evidenceIds":["e12"]}],"limitations":["Whether the rule on similar exposure also covers ovarian cancer is UNKNOWN. The archived French text refers to points 4° to 6°, the archived Dutch text to points 4° and 5° only. The Official Gazette text of the Act of 14 June 2022 is needed in both languages.","No royal decree designating other diseases under point 3° was found among the texts read.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the eligible diseases (art. 118).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the eligible diseases (art. 118)."}]}
```

## lk-c9d1660e-b82c-4df5-8607-a93484c6fab9

- inputSha256: `6a2b245b4521b646091be98e6a315f5f7b3953a79fbefc6f04a657d24da713e4`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-b0ec70c77ebd700de12cfd8d (cited), foreign-workers-act-1999-recopy-2026-12/p-2ac97c80e3da8df41e7829e8 (cited), foreign-workers-act-1999-recopy-2026-12/p-0edc0b7bbdbb39abde47daa2 (context), foreign-workers-act-1999-recopy-2026-12/p-49e98d93287c3eaf2b61b0dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c9d1660e-b82c-4df5-8607-a93484c6fab9","kind":"deadline","title":"Appeal against refusal or withdrawal of a Flemish work authorisation: by the worker for an authorisation of indefinite duration, by the employer for one of fixed duration; within one month, by registered letter or electronic platform, reasoned, on pain of nullity","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-2ac97c80e3da8df41e7829e8","quote":"[1 Het beroep wordt ingesteld bij ter post aangetekende brief of via het elektronisch platform binnen een maand na kennisgeving van de aangetekende brief of na kennisgeving via het elektronisch platform waarbij de beslissing tot weigering of intrekking wordt betekend]1."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-2ac97c80e3da8df41e7829e8","quote":"De voorschriften uit de voorgaande leden zijn voorzien op straffe van nietigheid."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-2ac97c80e3da8df41e7829e8","quote":"(1)<DVR 2023-10-27/17, art. 3, 017; Inwerkingtreding : 10-12-2023>"},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-2ac97c80e3da8df41e7829e8","quote":"Het moet gemotiveerd zijn en opgesteld in één van de drie landstalen."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b0ec70c77ebd700de12cfd8d","quote":"Tegen een beslissing tot weigering of intrekking van de toelating tot arbeid kunnen, op straffe van onontvankelijkheid, de volgende personen beroep aantekenen bij de bevoegde overheid:"},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b0ec70c77ebd700de12cfd8d","quote":"1° de buitenlandse werknemer of diens mandataris als de beslissing tot weigering of intrekking betrekking heeft op een toelating tot arbeid van onbepaalde duur;"},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b0ec70c77ebd700de12cfd8d","quote":"2° de werkgever of diens mandataris als de beslissing tot weigering of intrekking betrekking heeft op een toelating tot arbeid van bepaalde duur."},{"id":"e8","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b0ec70c77ebd700de12cfd8d","quote":"(1)<DVR 2023-10-27/17, art. 2, 017; Inwerkingtreding : 10-12-2023>"}],"actor":{"text":"In the Flemish Region: the foreign worker or an authorised agent where the refusal or withdrawal concerns a work authorisation of indefinite duration; the employer or an authorised agent where it concerns a work authorisation of fixed duration.","evidenceIds":["e5","e6","e7"]},"action":{"text":"May appeal by registered post or via the electronic platform of the cooperation agreement of 2 February 2018; the appeal must be reasoned and drafted in one of the three national languages.","evidenceIds":["e1","e4"]},"conditions":[{"text":"An appeal by anyone else is inadmissible (Flemish art. 9). The worker therefore cannot appeal against a decision on an authorisation of fixed duration, nor the employer against one on an authorisation of indefinite duration.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Form and time requirements are on pain of nullity.","evidenceIds":["e2"]}],"timing":[{"text":"Within one month of notification of the registered letter or of notification via the electronic platform.","evidenceIds":["e1"]},{"text":"The Flemish wording of arts. 9 and 10 applies from 10 December 2023.","evidenceIds":["e3","e8"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variants of arts. 9 and 10.","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The Flemish Region variants (Art. X_VLAAMS_GEWEST) of arts. 9 and 10 are the texts read; federal, Walloon and German-speaking variants differ. Art. 9 names the competent authority as the body to appeal to. How the month is counted was not read.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-d4ccb251-f110-495b-a5d5-2fd0277f6009

- inputSha256: `1626480c7420ce3952e5bc4643025bda7c4b9ef31d92433931573463239df75f`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-526a541b0af27172ebb57bf7 (context), temporary-work-act-1987-recopy-2026-12/p-e2c6661cf82ab083d844f97b (cited), temporary-work-act-1987-recopy-2026-12/p-f4404edfb00680ee60e748e6 (cited), temporary-work-act-1987-recopy-2026-12/p-f31e0476c3561a4cfde205b0 (context), labour-act-2026-05-18/p-ba1bc6233da001780d4fc2d0 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (cited), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4ccb251-f110-495b-a5d5-2fd0277f6009","kind":"obligation","title":"Temporary Work Act, art. 8, §§ 2 and 3: the agency contract is in writing by the start of employment, and otherwise only the rules for open-ended contracts apply","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt :"},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"- door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van Verordening (EU) nr. 910/2014"},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"- of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren. In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Bij ontstentenis van een geschrift overeenkomstig de bepalingen van paragraaf 2 gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:"},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"2° het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;"},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"3° de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst als bedoeld in de bepaling onder 2°;"},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"4° het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling en met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat."},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-f4404edfb00680ee60e748e6","quote":"(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>"},{"id":"e11","sourceId":"labour-act-2026-05-18","passageId":"p-ddac4ba095c1cfb9a5c6b7ed","quote":"c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven."},{"id":"e12","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>"}],"actor":{"text":"The temporary work agency.","evidenceIds":["e1"]},"action":{"text":"Has the contract for temporary agency work recorded in writing at the latest when the agency worker enters employment.","evidenceIds":["e1"]},"conditions":[{"text":"An electronically signed contract counts as written if it is signed with a qualified electronic signature or a qualified electronic seal within Regulation (EU) No 910/2014.","evidenceIds":["e2","e3"]},{"text":"It also counts as written if another electronic signature ensures the identity of the parties, their consent to the content and the integrity of the contract. In a dispute the agency proves that the signature does this.","evidenceIds":["e2","e4"]},{"text":"Without a writing that meets § 2, only the rules for open-ended employment contracts apply. The agency worker may then end the contract within seven days after entering employment, without notice or compensation.","evidenceIds":["e5"]}],"exceptions":[{"text":"The consequence of a missing writing does not apply if all three remaining conditions are met. First, before the start the agency sent the worker a draft electronic contract for signature, which the worker had not signed by the start. Second, the worker began work for the user at the time stated in the draft. Third, the agency declared the employment (Dimona) at the latest when the work for the user began.","evidenceIds":["e6","e7","e8","e9"]}],"timing":[{"text":"Since 11 June 2026 the first paragraph of § 2 and condition 1° of § 3 are repealed (Act of 18 May 2026, art. 26).","evidenceIds":["e10","e11"]},{"text":"Art. 8 has had its present structure since 1 October 2016 (Act of 30 August 2016).","evidenceIds":["e12"]}],"limitations":["The text states the writing duty without naming who bears it. Naming the agency is a reading of §§ 2 to 4, which place the proof, the draft and the storage with the agency.","What the repealed first paragraph of § 2 and condition 1° of § 3 said before 11 June 2026 was not read.","For an open-ended agency contract, art. 8ter, § 2, has its own writing rule.","Read in the archived Dutch consolidation of the Act of 24 July 1987 (text updated to 1 June 2026). The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18; this record states only the writing duty and the consequence of its absence (§§ 2 and 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18","evidenceIds":["e1"],"note":"Atomic successor: the writing duty and the consequence of its absence (§§ 2 and 3)."}]}
```

## lk-e963c2fa-5587-4ba4-b16a-d2f8170b0c7a

- inputSha256: `5920dc34c146f8d0966a6f60f9939f07565f87c9516506d8a311993d3726acc9`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (context), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e963c2fa-5587-4ba4-b16a-d2f8170b0c7a","kind":"exception","title":"Permit-free acts decree art. 2.1, 10°, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no environmental permit for urban-development acts is needed to place all kinds of small garden constructions such as garden ornaments, letterboxes, barbecues and play equipment, provided no permit-bound change of function is made and the number of dwelling units stays unchanged; art. 2.2, 1°, does not set the 30 m radius for this item","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3° het aantal woongelegenheden blijft ongewijzigd;"}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the landscaper placing small garden constructions.","evidenceIds":["e1","e2"]},"action":{"text":"May place small garden constructions without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"No permit-bound change of function is made and the number of dwelling units stays unchanged (art. 2.2, 2° and 3°).","evidenceIds":["e4"]},{"text":"The 30 m radius of art. 2.2, 1°, lists items 1° to 5°, 8° to 9°, 11° to 14° and 16° of art. 2.1, not item 10°.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 2.1 from 5 September 2026 and of art. 2.2 from 1 March 2026, each with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","The decree gives examples ('zoals') but no size limit for 'small garden constructions'; whether a construction is small is a question of fact.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-44311a43-16ed-4519-bd6e-ccdd6460d09f, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined seven exemptions of art. 2.1 (items 5° to 11°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 2.1, 10° (small garden constructions). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44311a43-16ed-4519-bd6e-ccdd6460d09f","evidenceIds":["e2"],"note":"Atomic successor: art. 2.1, 10° (small garden constructions)."}]}
```

## lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb

- inputSha256: `5971ee6b0b7fc6a7052da151e39fd3e0fb38fee96e28ed194eab4ebbfbb2f91f`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-bbf3ecfa50fbea22b71ef998 (context), foreign-workers-act-1999-recopy-2026-12/p-1764289d15457280d71c2d61 (cited), foreign-workers-act-1999-recopy-2026-12/p-b73cf61f936f7c85e56da364 (cited), foreign-workers-act-1999-recopy-2026-12/p-6046419608ca4a7175ee8239 (context), foreign-workers-act-1999-recopy-2026-12/p-be80bf939ec0633bff4ee6ac (context), foreign-workers-act-1999-recopy-2026-12/p-3a08cf6df33510f06aa11d66 (cited), foreign-workers-act-1999-recopy-2026-12/p-2fddd9f5fc0dcdf94d5123ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb","kind":"definition","title":"Foreign Workers Act of 30 April 1999 arts. 2 and 3, for the regional variants still in force (not the Brussels-Capital Region since 1 October 2024): foreign national, third-country national, and assimilation of non-contract work under another's authority","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-1764289d15457280d71c2d61","quote":"1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;"},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-1764289d15457280d71c2d61","quote":"4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van artikel 17, § 1, van het Verdrag tot oprichting van Europese Gemeenschap"},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"Art. 3. Deze wet is van toepassing op de buitenlandse werknemers en op de werkgevers."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"met buitenlandse werknemers : de buitenlandse onderdanen die anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;"},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"met werkgevers : de personen die de onder 1° genoemde personen tewerkstellen."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"Opgeheven voor Brussels Hoofdstedelijk Gewest door <ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024>"},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018"}],"actor":{"text":"Employers and foreign workers within the Act's scope, where the Act still applies.","evidenceIds":["e3"]},"action":{"text":"\"Foreign nationals and workers\" are those without Belgian nationality; a \"third-country national\" is anyone who is not an EU citizen and does not enjoy EU free-movement rights; persons working under another's authority without an employment contract count as foreign workers and those employing them as employers.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"The Act is repealed for the Brussels-Capital Region from 1 October 2024 (ordinance of 1 February 2024, art. 25), so these definitions do not apply there from that date.","evidenceIds":["e6"]},{"text":"The Act of 9 May 2018, art. 11, repealed the Act from 24 December 2018 except for young au pairs, for whom only arts. 4, §§ 1 and 2, 5, 8, 9, 10, 11 and 13 stay applicable. Arts. 2 and 3 are not on that list. The archived consolidation nevertheless still shows Flemish and German-speaking variants that were amended after that date. How far the federal repeal reaches is UNKNOWN from this text.","evidenceIds":["e7"]}],"timing":[{"text":"Repeal dates given by the publisher: 24 December 2018 (Act of 9 May 2018, with the exception for young au pairs) and 1 October 2024 (Brussels-Capital Region).","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, arts. 2 and 3 (no Flemish variant shown for these articles).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The jurisdiction field stays BE because it cannot name several regions together. It does not mean that arts. 2 and 3 apply in the whole of Belgium: read it with the conditions. Whether arts. 2 and 3 apply in the Walloon Region, the Flemish Region and the German-speaking Community today was not confirmed in regional legislation, and neither the Act of 9 May 2018 nor the ordinance of 1 February 2024 was read for this record.","The German-speaking variant of art. 2 was not used.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### programme-act-2006-12-27-fr p-270644a46b7c5996a2bad960 (context by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7)

```text
(1)<L 2014-02-26/08, art. 2, 019; En vigueur : 01-04-2014>
(2)<L 2019-05-05/07, art. 4, 035; En vigueur : 01-06-2019>
(3)<L 2022-06-14/14, art. 3, 043; En vigueur : 19-08-2022>
```

### programme-act-2006-12-27-fr p-0c5e6089e2a9b7d9eb7f2000 (cited by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7)

```text
Art. 121.L'intervention du Fonds amiante en faveur des victimes du mésothéliome est intégralement cumulable avec toute prestation sociale, accordée en vertu d'une législation belge ou étrangère.
L'intervention du Fonds amiante en faveur des victimes d'une maladie visée par ou en vertu [1 de l'article 118, 2°, 3°, [2 4°, 5° et 6°]2]1, fait l'objet d'une réduction forfaitaire exprimée en pourcentage de l'intervention du Fonds Amiante lorsque la victime de cette maladie bénéficie d'une réparation, à l'exclusion de celles qui ont trait au remboursement des soins de santé, pour la même affection en vertu :
- soit des lois relatives à la réparation des dommages résultant des maladies professionnelles et à la répartition des dommages résultant de celle-ci, coordonnées le 3 juin 1970 ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public ou d'une législation étrangère équivalente;
- soit des indemnités d'incapacité primaire ou d'invalidité accordées dans le cadre de l'assurance obligatoire soins de santé et indemnités ou d'une législation étrangère équivalente;
- soit de toute législation ou réglementation relative aux absences pour maladie ou invalidité en vigueur dans le secteur public;
- soit d'un dédommagement versé par l'entreprise responsable du dommage dans le cadre d'une procédure judiciaire ou d'une transaction.
Le Roi fixe les modalités de calcul de la réduction forfaitaire visée à l'alinéa 2.
----------
(1)<L 2019-05-05/07, art. 5, 035; En vigueur : 01-06-2019>
(2)<L 2022-06-14/14, art. 4, 043; En vigueur : 19-08-2022>
```

### programme-act-2006-12-27-fr p-3cfb19c555473f239bd16bd4 (context by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7)

```text
Art. 122. L'intervention du Fonds amiante n'est pas prise en considération pour la détermination des ressources dont il est tenu compte pour l'octroi de prestations sociales liées aux ressources d'un bénéficiaire, de son conjoint, cohabitant, ménage ou personne à charge.
Ce principe s'applique notamment :
1° aux indemnités d'incapacité de travail primaire ou d'invalidité, octroyées dans le cadre de l'assurance obligatoire soins de santé et indemnités;
2° aux allocations pour handicapés;
3° au revenu d'intégration;
4° à l'aide sociale;
5° la garantie de revenus aux personnes âgées.
```

### programme-act-2006-12-27 p-2580b30d47aef9daa76dee34 (context by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7, lk-262168ae-d4cf-47a8-8c10-73ed74866923, lk-6b377f42-77a7-401e-ba73-9e498a9c79db)

```text
Art. 132. In artikel 6 van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, wordt een 10� ingelast, luidende :
" 10� een tegemoetkoming te betalen aan de slachtoffers van asbest overeenkomstig Titel IV, Hoofdstuk VI, van de programmawet (I) van 27 december 2006 ".
Afdeling 7. - Slotbepaling.
```

### programme-act-2006-12-27 p-ffd948d6158d0332701825ef (cited by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7, lk-262168ae-d4cf-47a8-8c10-73ed74866923, lk-6b377f42-77a7-401e-ba73-9e498a9c79db)

```text
Art. 133. Dit hoofdstuk treedt in werking op 1 april 2007 met uitzondering van de artikelen 116, 2� en 3�, en 125, �� 1 en 2.
De artikelen 116, 2� en 3�, en 125, �� 1 en 2 treden gelijktijdig in werking op een, door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, bepaalde datum.
(NOTA : Inwerkingtreding van artikelen 116, 2� en 3�, en 125, �� 1 en 2, vastgesteld op 01-04-2007 door KB 2007-05-11/35, art. 19)
HOOFDSTUK VII. - Dagbedrag van de minimum invaliditeitsuitkering.
```

### programme-act-2006-12-27 p-94bf4ad3df8fccfbc363b83f (context by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7, lk-262168ae-d4cf-47a8-8c10-73ed74866923, lk-6b377f42-77a7-401e-ba73-9e498a9c79db)

```text
Art. 134. In artikel 87, laatste lid, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, ingevoegd bij de wet van 24 december 2002, worden de woorden " 93 en 93bis " "vervangen door de woorden " 93, 93bis en 93ter ".
```

### programme-act-2006-12-27-fr p-658f675f0604877cbfd5d809 (cited by lk-262168ae-d4cf-47a8-8c10-73ed74866923, lk-6b377f42-77a7-401e-ba73-9e498a9c79db)

```text
Art. 118.Peuvent prétendre à l'intervention du Fonds amiante, dans les conditions prévues par ou en vertu de la présente loi, les personnes - et les ayants droit de ces personnes - atteintes :
1° de mesothéliome;
2° d'asbestose;
3° d'autres maladies déterminées par le Roi, par arrêté délibéré en Conseil des ministres, et dont il est démontré qu'elles sont causées de façon déterminante par une exposition à l'amiante.
[1 4° de cancer du larynx provoqué par l'amiante;]1
[1 5° de cancer du poumon provoqué par l'amiante;]1
[2 6° de cancer de l'ovaire provoqué par l'amiante.]2
[1 En ce qui concerne les maladies visées aux points [2 4° à 6°]2, l'intervention du Fonds amiante suppose une exposition à l'amiante équivalente à celle qui est exigée pour la reconnaissance de ces affections en tant que maladies professionnelles.]1
----------
(1)<L 2019-05-05/07, art. 3, 035; En vigueur : 01-06-2019>
(2)<L 2022-06-14/14, art. 2, 043; En vigueur : 19-08-2022>
```

### programme-act-2006-12-27-fr p-7eb190e7f6197759aa74b6eb (cited by lk-262168ae-d4cf-47a8-8c10-73ed74866923, lk-6b377f42-77a7-401e-ba73-9e498a9c79db)

```text
Art. 119.§ 1er. [1 Fedris]1 statue en application des dispositions de la présente loi, sur toute demande d'indemnisation [2 ainsi que sur toute demande de révision des indemnités acquises introduites]2 par les personnes visées à l'article 118. Ces demandes lui sont adressées par écrit ou au moyen d'un procédé électronique.
[2 Le Roi fixe les modalités selon lesquelles les demandes d'indemnisation ou de révision sont introduites et instruites, ainsi que les modalités selon lesquelles Fedris peut procéder à la révision d'office.]2
§ 2. Les demandeurs doivent apporter la preuve de l'exposition au risque de l'amiante en Belgique. Sauf dans le cas où le demandeur est atteint du mésothéliome, la preuve doit être apportée au regard des critères d'exposition au risque de l'amiante ou des critères de diagnostic tels que déterminés par [1 Fedris]1.
Le Roi, par arrêté délibéré en Conseil des ministres, et après avis du Comité de gestion, peut, pour l'application du présent chapitre, fixer les critères visés à l'alinéa précédent. Les critères d'exposition peuvent différer suivant le type d'exposition au risque.
----------
(1)<AR 2017-11-23/22, art. 226, 032; En vigueur : 01-01-2017>
(2)<L 2022-02-28/04, art. 30, 041; En vigueur : 19-03-2022>
Section 4. - De l'intervention du Fonds amiante.
```

### programme-act-2006-12-27-fr p-1ab5f0f7007b6d3d68729500 (context by lk-262168ae-d4cf-47a8-8c10-73ed74866923; excerpt; retrieve the complete passage with source.passages)

```text
Art. 120.§ 1er. Le Fonds amiante intervient en faveur de chaque personne atteinte d'une maladie liée à l'amiante dont la demande fait l'objet d'une décision positive.
[2 L'intervention consiste en une rente mensuelle forfaitaire due à partir du 1er jour du mois au cours duquel l'existence de la maladie reconnue a été objectivée. Toutefois, l'indemnisation ne peut débuter, au plus tôt, que le 1er jour du 4ème mois précédent celui au cours duquel la demande a été introduite.]2
[2 Dans les conditions et suivant les critères déterminés par le Roi, par arrêté délibéré en Conseil des ministres, la rente mensuelle forfaitaire pour les maladies visées à l'article 118, 2°, 3°, [3 4°, 5° et 6°]3, est réduite de manière inversement proportionnelle au dommage subi.]2
Par arrêté délibéré en Conseil des ministres, le Roi fixe les montants, les conditions et les modalités d'octroi et de paiement de cette rente.
[1 Le Fonds amiante rembourse la quote-part du coût des soins de santé qui sont en rapport avec la maladie visée à l'article 118 et qui, conformément à la loi relative à l'assurance obligatoire soins de santé et indemnités coordonnée le 14 juillet 1994 et après l'intervention accordée sur la base de cette dernière, est à charge de la personne atteinte de cette maladie, pour autant que la personne ne bénéficie pas du remboursement des soins de santé pour la même affection en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public.
Si la personne atteinte de la maladie visée à l'article 118 requiert absolument et normalement, de par son état, l'assistance d'une autre personne, elle peut prétendre, à partir du jour où la demande est introduite, à une intervention complémentaire, fixée en fonction du degré de nécessité de cette assistance, sur la base du revenu minimum mensuel moyen garanti tel que fixé pour un travailleur à temps plein par convention collective de travail conclue au sein du Conseil national du travail et applicable à la date d'octroi de l'intervention complémentaire pour autant que cette personne ne bénéficie pas d'une indemnisation pour la même affection en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public.]1
[2 Lorsqu'il s'agit d'une maladie visée à l'article 118, 1°, il est versé, le mois suivant la décision positive, un capital de 10 000 euros.]2
§ 2. (Si la victime meurt des suites de la maladie visée à l'article 118, le Fonds amiante intervient en faveur des ayants droit de la victime à charge de celle-ci au moment de son décès. Par ayant droit à charge de la victime, il y à lieu d'entendre :
1° le conjoint ni divorcé ni séparé de corps au moment du décès ou le partenaire qui cohabitait légalement avec la victime au moment du décès de celui-ci et qui avait établi avec lui, conformément à l'article 1478 du Code civil, un contrat obligeant les parties à un devoir de secours qui, même après une rupture éventuelle, peut avoir des conséquences financières, et à condition que :
a) le mariage ait été contracté ou la cohabitation légale ait débuté à un moment où la victime n'était pas encore admise au bénéfice de la réparation organisée par la présente loi, ou
b) le mariage ait été contracté ou la cohabitation légale ait débuté après le moment où la victime a été admise au bénéfice de la réparation organisée par la présente loi, pour autant que ce mariage ait été contracté ou cette cohabitation légale ait débuté au moins 365 jours avant le décès de la victime, ou
c) un enfant soit issu du mariage ou de la cohabitation légale, ou
d) au moment du décès, un enfant soit à charge des conjoints ou des cohabitants légaux pour lequel l'un d'eux bénéficiait des allocations familiales;
2° le survivant, divorcé ou séparé de corps, qui bénéficiait d'une pension alimentaire légale ou fixée par convention à charge de la victime ainsi que le survivant d'une cohabitation légale dissoute qui bénéficiait d'une pension alimentaire fixée par convention à charge de la victime;
3° les enfants tant qu'ils ont droit à des allocations familiales et en tout cas jusqu'à l'âge de 18 ans.
L'intervention consiste en un capital. Par arrêté délibéré en Conseil des ministres, le Roi fixe les modalités de paiement et le montant de ce capital qui peut varier selon la maladie dont la victime était atteinte ainsi qu'en fonction de la catégorie à laquelle appartient l'ayant droit bénéficiaire.
Si la victime n'a pas introduit de demande en application de la présente loi, les ayants droit disposent d'un délai de six mois à compter du décès de la victime pour introduire une demande, pour autant que la date du décès soit postérieure au 31 mars 2007.) <L 2007-05-11/53, art. 18, 003; En vigueur : 01-04-2007>
[2 § 3. Si la victime meurt des suites de la maladie visée à l'article 118, le Fonds amiante verse une indemnité pour frais funéraires équivalente aux frais réellement supportés, plafonnés à 1000,00 euros, à la personne qui a pris en charge ces frais, pour autant qu'aucune indemnité n'ait été accordée à ce titre en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travai
[... 643 more characters]
```

### flemish-single-desk-premiums-decree-2022-02-04 p-964338148644d1b38ef50ff6 (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Tekst
Hoofdstuk 1. - Oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies
Afdeling 1. - Oprichting uniek loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6f4848c2cc4d55170fd4bb4f (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Artikel 1.Conform artikel 12.6.1, § 1 van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 1 van de Vlaamse Codex Wonen van 2021 wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:
1° de tegemoetkoming, vermeld in Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het besluit Vlaamse Codex Wonen van 2021;
2°[1 de premies, vermeld in artikel 6.4.1/6, &#1031; 1, van het Energiebesluit van 19 november 2010.]1.
----------
(1)<BVR 2023-06-16/13, art. 109, 006; Inwerkingtreding : 07-09-2023>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-37b28655a808fcbd443e7d0f (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 2.Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid [1 Wonen in Vlaanderen dat is opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen]1, hierna agentschap genoemd, wordt conform artikel 12.6.1, § 2, eerste lid van het Energiedecreet en artikel 5.75/1, § 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
[2 Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij titel II van het Energiebesluit van 19 november 2010, hierna het VEKA genoemd, wordt conform artikel 12.6.1, § 2, eerste lid van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.]2
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan mee in voor de behandeling en de verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan in voor de uitbetaling van de tegemoetkomingen en de premies, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij vorderen de onterecht uitbetaalde tegemoetkomingen en premies, vermeld in artikel 1, terug.
Als uitgekeerde tegemoetkomingen of premies worden teruggevorderd, gelden de volgende specifieke regelingen:
1° de teruggevorderde tegemoetkomingen waarvoor een vergoeding is toegekend conform artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021, worden met toepassing van artikel 5.2 van de Vlaamse Codex Wonen van 2021 toegewezen aan het Fonds voor de Huisvesting;
2° de teruggevorderde premies waarvoor een vergoeding is toegekend conform artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, worden met toepassing van artikel 3.2.1, § 2, 2° van het Energiedecreet van 8 mei 2009 toegewezen aan het Energiefonds;
3° de teruggevorderde premies of tegemoetkomingen waarvoor geen vergoeding is toegekend conform punt 1° of 2°, worden toegewezen aan de elektriciteitsdistributienetbeheerder die is aangewezen voor het geografisch gebied waar het gebouw waarvoor de teruggevorderde premie of tegemoetkoming is uitgekeerd, ligt.
Als er voor een premie of tegemoetkoming een samenloop is tussen meerdere vergoedingen als vermeld in artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021 en artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, wordt de teruggevorderde premie of tegemoetkoming, in afwijking van het vijfde lid, naar verhouding toegewezen aan het Fonds voor de Huisvesting, het Energiefonds, en de elektriciteitsdistributienetbeheerder, overeenkomstig het aandeel in de financiering ervan.
Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij het besluit van de Vlaamse regering van 19 november 2010, [2 ...]2 genoemd, wordt, conform artikel 13.1.1 van het Energiedecreet, belast met de controle op de taken uitgevoerd door de elektriciteitsdistributienetbeheerders of hun werkmaatschappij.
De verdeling van de taken, vermeld in dit artikel, tussen het agentschap en de elektriciteitsdistributienetbeheerders of hun werkmaatschappij en het VEKA, binnen het unieke loket, wordt verder gedetailleerd vastgelegd in een samenwerkingsovereenkomst.
----------
(1)<BVR 2023-12-08/12, art. 33, 004; Inwerkingtreding : 08-01-2024>
(2)<BVR 2024-05-03/42, art. 104, 008; Inwerkingtreding : 05-07-2024>
Afdeling 2. - Procedure voor aanvragen ingediend via het unieke loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-ac52bfad5e28fefa8e518381 (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 3.De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking.
De aanvragen, vermeld in artikel 1, bevatten:
1° het digitaal ondertekende en volledig ingevulde aanvraagformulier;
2° een gedetailleerde opsomming van de uitgevoerde werkzaamheden;
3° een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;
4° een attest van de aannemer over de uitgevoerde werkzaamheden;
5° het huurcontract met een woonmaatschappij, vermeld in artikel 4.36 van de Vlaamse Codex Wonen van 2021, als de verhuurder, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, de aanvraag indient;
6° in voorkomend geval, het attest, vermeld in artikel 5.189, § 2, eerste lid, 6°, a) van het Besluit Vlaamse Codex Wonen van 2021;
7° alle bewijsstukken die opgelegd zijn door de Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid;
8° in voorkomend geval, de meest recente attesten van de werkgever, die de noodzakelijke gegevens bevatten op basis waarvan het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten uit het buitenland of verworven bij een Europese of internationale instelling kunnen worden vastgesteld, als de aanvrager een ambtenaar van de Europese Unie of een andere internationale organisatie is;
9° in voorkomend geval, het meest recente buitenlandse aanslagbiljet waaruit het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten kunnen worden vastgesteld, als de aanvrager in het buitenland werkt.
De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket.
De aanvrager legt op eenvoudig verzoek van het unieke loket de originelen van de documenten, vermeld in het eerste lid, punt 3° tot en met 9°, voor.
De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan.
Het elektronisch formulier, vermeld in het eerste lid, alsook iedere wijziging aan het elektronisch formulier en in voorkomend geval de bijbehorende attesten die moeten worden gebruikt om de premies en de tegemoetkomingen, vermeld in artikel 1, te verkrijgen, worden ter goedkeuring voorgelegd aan het agentschap en het VEKA.
----------
(1)<BVR 2025-05-23/10, art. 34, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-9d167620e95f83a986da6e62 (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 4.§ 1. Het unieke loket bezorgt de aanvrager binnen een maand na de ontvangst van de aanvraag een ontvangstmelding met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, met vermelding van het verdere verloop van de procedure.
§ 2. Binnen [1 zes]1 maanden na de aanvraagdatum wordt het overzicht van de elementen die nuttig zijn voor de berekening van de tegemoetkoming of de premie, vermeld in artikel 1, desgevallend aangevuld met het overzicht van de facturen die in aanmerking worden genomen, of de beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, bezorgd aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt.
§ 3. Als de aanvrager het niet eens is met het overzicht, vermeld in paragraaf 2, kan die binnen een maand na de ontvangst ervan met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld, beroep instellen. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de beslissing in beroep overgemaakt aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, betwisten door binnen een maand na de ontvangst ervan beroep in te stellen bij het unieke loket, met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de weigering bevestigd, of worden de aangepaste berekeningselementen aan de aanvrager bezorgd via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen [1 zes]1 maanden na de aanvraagdatum noch een beslissing tot weigering, noch het overzicht, vermeld in paragraaf 2, heeft ontvangen, kan de aanvrager binnen een maand, na deze termijn van [1 zes]1 maanden beroep aantekenen bij het unieke loket tegen het stilzitten met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de aanvraag geweigerd, of worden de berekeningselementen aan de aanvrager bezorgd. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
§ 4. Het unieke loket bezorgt de definitieve beslissing tot het verlenen van de tegemoetkoming aan de aanvrager met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, en betaalt de tegemoetkoming uit binnen [1 tien]1 maanden na de aanvraagdatum. De tegemoetkoming wordt uitbetaald aan de aanvrager.
De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de tegemoetkomingen ter beschikking van het unieke loket en legt ze onmiddellijk voor op eenvoudig verzoek van het unieke loket.
§ 5. [1 ...]1.
----------
(1)<BVR 2025-05-23/10, art. 35, 009; Inwerkingtreding : 01-07-2025>
```

### programme-act-2006-12-27-fr p-ef9a74e9026a155273a6102d (context by lk-6b377f42-77a7-401e-ba73-9e498a9c79db)

```text
Art. 117. Ce fonds est créé hors ONSS-gestion globale tel que visé à l'article 5, alinéa 1er, 2°, de la loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs.
Section 3. - Champ d'application et procédure.
```

### programme-act-2006-12-27 p-e64b9a7ea280b2fc2c05d056 (context by lk-6b377f42-77a7-401e-ba73-9e498a9c79db)

```text
Art. 117. Dit fonds wordt buiten RSZ-globaal beheer zoals bedoeld in artikel 5, eerste lid, 2�, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders ingesteld.
Afdeling 3. - Toepassingsgebied en procedure.
```

### programme-act-2006-12-27 p-6fdc9ccd29811a01a3e27779 (cited by lk-6b377f42-77a7-401e-ba73-9e498a9c79db)

```text
Art. 118.Kunnen aanspraak maken op een tegemoetkoming door het Asbestfonds, onder de voorwaarden bepaald bij of krachtens deze wet de personen - alsook de rechthebbenden van deze personen - die getroffen zijn door :
1� mesothelioom;
2� asbestose;
3� andere ziekten bepaald door de Koning bij een besluit vastgesteld na overleg in de Ministerraad en waarvan is bewezen dat ze op een beslissende manier het gevolg zijn van een blootstelling aan asbest.
[1 4� larynxkanker veroorzaakt door asbest;]1
[1 5� longkanker veroorzaakt door asbest;]1
[2 6� eierstokkanker veroorzaakt door asbest.]2
[1 Aangaande de in 4� en 5�, bedoelde ziekten wordt met het oog op de tegemoetkoming van het Asbestfonds verondersteld dat het slachtoffer op gelijkaardige wijze aan asbest werd blootgesteld als vereist voor de erkenning van deze aandoeningen als beroepsziekten.]1
----------
(1)<W 2019-05-05/07, art. 3, 035; Inwerkingtreding : 01-06-2019>
(2)<W 2022-06-14/14, art. 2, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-e5b33c7758c2bc53eba3362a (context by lk-6b377f42-77a7-401e-ba73-9e498a9c79db)

```text
Art. 119.� 1. [1 Fedris]1 doet uitspraak bij toepassing van de bepalingen van deze wet over iedere aanvraag om vergoeding [2 alsmede over iedere aanvraag om herziening van reeds toegekende vergoedingen]2 ingediend door de personen bedoeld in artikel 118. Deze aanvragen worden schriftelijk of door middel van een elektronische techniek aan het Fonds gericht.
[2 De Koning stelt de nadere regels vast volgens dewelke de aanvragen om vergoeding of herziening worden ingediend en onderzocht, alsmede de nadere regels volgens dewelke Fedris de herziening ambtshalve kan uitvoeren.]2
� 2. De aanvragers moeten het bewijs leveren van de blootstelling in Belgi� aan het asbestrisico. Behoudens indien de aanvrager door een mesothelioom getroffen is, moet het bewijs geleverd worden ten aanzien van de criteria van blootstelling aan het asbestrisico of de diagnostische criteria zoals bepaald door [1 Fedris]1.
De Koning kan voor de toepassing van dit hoofdstuk, bij een besluit vastgesteld na overleg in de Ministerraad, na advies van het Beheerscomit�, de in het vorige lid bedoelde criteria bepalen. De blootstellingcriteria kunnen verschillen volgens het type van blootstelling aan het risico.
----------
(1)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(2)<W 2022-02-28/04, art. 30, 041; Inwerkingtreding : 19-03-2022>
Afdeling 4. - De tegemoetkoming van het Asbestfonds.
```

### foreign-workers-act-1999-recopy-2026-12 p-b0ec70c77ebd700de12cfd8d (cited by lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

```text
Art. 9. De buitenlandse werknemer die wettig in België verblijft en wiens arbeidskaart wordt geweigerd of ingetrokken, alsmede de werkgever wiens arbeidsvergunning wordt geweigerd of ingetrokken, kunnen in beroep gaan bij de bevoegde overheid.
Art. 9_VLAAMS_GEWEST. [1 Tegen een beslissing tot weigering of intrekking van de toelating tot arbeid kunnen, op straffe van onontvankelijkheid, de volgende personen beroep aantekenen bij de bevoegde overheid:
1° de buitenlandse werknemer of diens mandataris als de beslissing tot weigering of intrekking betrekking heeft op een toelating tot arbeid van onbepaalde duur;
2° de werkgever of diens mandataris als de beslissing tot weigering of intrekking betrekking heeft op een toelating tot arbeid van bepaalde duur.]1
----------
(1)<DVR 2023-10-27/17, art. 2, 017; Inwerkingtreding : 10-12-2023>
```

### foreign-workers-act-1999-recopy-2026-12 p-2ac97c80e3da8df41e7829e8 (cited by lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

```text
Art. 10. Het beroep wordt ingesteld bij ter post aangetekende brief binnen een maand na kennisgeving van de aangetekende brief waarbij de beslissing tot weigering of intrekking wordt betekend.
Het moet gemotiveerd zijn en opgesteld in één van de drie landstalen.
De voorschriften uit de voorgaande leden zijn voorzien op straffe van nietigheid.
De Koning kan de andere nadere regelen van de beroepsprocedure bepalen.
Art. 10_VLAAMS_GEWEST.
[1 Het beroep wordt ingesteld bij ter post aangetekende brief of via het elektronisch platform binnen een maand na kennisgeving van de aangetekende brief of na kennisgeving via het elektronisch platform waarbij de beslissing tot weigering of intrekking wordt betekend]1.
Het moet gemotiveerd zijn en opgesteld in één van de drie landstalen.
De voorschriften uit de voorgaande leden zijn voorzien op straffe van nietigheid.
De [1 Vlaamse Regering]1 kan de andere nadere regelen van de beroepsprocedure bepalen.
[1 In het eerste lid wordt verstaan onder elektronisch platform: het elektronisch platform, vermeld in artikel 40 van het samenwerkingsakkoord van 2 februari 2018 tussen de Federale Staat, het Waalse Gewest, het Vlaamse Gewest, het Brusselse Hoofdstedelijke Gewest en de Duitstalige Gemeenschap over de coördinatie van het beleid voor de toekenning van arbeidsvergunningen en voor de toekenning van de verblijfsvergunning, alsook de normen betreffende de tewerkstelling en het verblijf van buitenlandse werknemers en de samenwerkingsakkoorden in uitvoering van voormeld artikel 40.]1
----------
(1)<DVR 2023-10-27/17, art. 3, 017; Inwerkingtreding : 10-12-2023>
Art. 10_DUITSTALIGE_GEMEENSCHAP.
Het beroep wordt ingesteld [2 per aangetekend schrijven of tegen afgifte van een gedagtekend ontvangstbewijs binnen een maand te rekenen vanaf de kennisgeving van het aangetekend schrijven]2 waarbij de beslissing tot weigering of intrekking wordt betekend.
Het moet gemotiveerd zijn en opgesteld in één van de drie landstalen.
De voorschriften uit de voorgaande leden zijn voorzien op straffe van nietigheid.
[1 De Regering]1 kan de andere nadere regelen van de beroepsprocedure bepalen.
----------
(1)<DDG 2016-04-25/10, art. 40, 006; Inwerkingtreding : 01-01-2016>
(2)<DDG 2023-03-27/17, art. 98, 015; Inwerkingtreding : 01-07-2023>
```

### foreign-workers-act-1999-recopy-2026-12 p-0edc0b7bbdbb39abde47daa2 (context by lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

```text
HOOFDSTUK VI. - Toezicht.
```

### foreign-workers-act-1999-recopy-2026-12 p-49e98d93287c3eaf2b61b0dc (context by lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

```text
§ 2. [3 De Regering]3 stelt de nadere regelen vast voor de indiening van de aanvragen om de arbeidsvergunningen en de arbeidskaarten en voor de verlenging of de vernieuwing ervan.
[3 Zij]3 stelt eveneens de nadere regelen vast tot toekenning, weigering en intrekking de arbeidsvergunningen en van de arbeidskaarten.
§ 3. Het bedrag van de kosten met betrekking tot de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen alsmede het bedrag van de kosten met betrekking tot hun aflevering kunnen het voorwerp uitmaken van forfaitaire vergoedingen te betalen door de aanvrager aan de overheden die respectievelijk belast zijn met de verrichtingen van behandeling en aflevering.
De bedragen van deze forfaitaire vergoedingen worden bepaald door [3 de Regering]3 zonder dat elk van deze bedragen meer mag bedragen dan maximum [1 200 euro]1.
----------
(1)<DDG 2016-04-25/10, art. 52,1°,7°, 006; Inwerkingtreding : 01-01-2016>
(3)<DDG 2016-04-25/10, art. 41, 006; Inwerkingtreding : 01-01-2016>
HOOFDSTUK V. - Beroep.
```

### temporary-work-act-1987-recopy-2026-12 p-526a541b0af27172ebb57bf7 (context by lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1° uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2° arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3° uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van één of meer gebruikers te worden gesteld.
```

### temporary-work-act-1987-recopy-2026-12 p-e2c6661cf82ab083d844f97b (cited by lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
Art. 8.[1 § 1. Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7, 2°, een arbeidsovereenkomst is.
De bepalingen van de artikelen 2, 3 en 5 zijn van toepassing op de arbeidsovereenkomst voor uitzendarbeid.
§ 2.[2 ...]2
De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt.
Voor de toepassing van [2 het eerste lid]2 wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt :
- door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG,
- of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren. In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.
§ 3. Bij ontstentenis van een geschrift overeenkomstig de bepalingen van paragraaf 2 gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst.
Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:
1° [2 ...]2
2° het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;
3° de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst als bedoeld in de bepaling onder 2°;
4° het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling en met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat.
§ 4. Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid wordt opgeslagen bij een verlener van een elektronische archiveringsdienst die of bij een uitzendbureau dat voor eigen rekening dergelijke dienst verleent. Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken. De toegang van de uitzendkracht tot het bewaarde exemplaar wordt op elk moment gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst of het uitzendbureau aan de uitzendkracht, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid.
Wanneer de uitzendkracht dit wenst, maakt de verlener van de elektronische archiveringsdienst of het uitzendbureau dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken, dan moet het uitzendbureau onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan hen kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, § 1, 17°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, of bij haarzelf.
Voor de toepassing van deze paragraaf wordt onder "elektronische archiveringsdienst" verstaan: een dienst zoals bepaald bij artikel I.18.17° en 18°, van het Wetboek van economisch recht.
De elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake gekwalificeerde elektronische archivering die vastgesteld worden door boek XII, titel 2, van het Wetboek van economisch recht.]1
----------
(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>
```

### temporary-work-act-1987-recopy-2026-12 p-f4404edfb00680ee60e748e6 (cited by lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### temporary-work-act-1987-recopy-2026-12 p-f31e0476c3561a4cfde205b0 (context by lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
Art. 8bis. [1 Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker. De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.
Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten.
Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>
```

### labour-act-2026-05-18 p-ba1bc6233da001780d4fc2d0 (context by lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
Art. 25. Deze afdeling treedt in werking op 1 juni 2026.
Afdeling 6. - Uitzendarbeid
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (cited by lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (context by lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (context by lk-e963c2fa-5587-4ba4-b16a-d2f8170b0c7a)

```text
Art. 1.6.[1 De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van [5 artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen]5;
3° een afgebakende oeverzone als vermeld in [3 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]3.
[4 [5 In afwijking van het eerste lid, is dit besluit]5 van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 5, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 9, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2019-04-26/48, art. 96, 014; Inwerkingtreding : 01-01-2019>
(4)<BVR 2022-11-25/07, art. 18, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Handelingen in, aan en bij woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (cited by lk-e963c2fa-5587-4ba4-b16a-d2f8170b0c7a)

```text
Art. 2.1.[3 Een omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :
1° [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;
2° [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
2/1° [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;
3° [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]7;
4° [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2. [6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;
[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6
9° [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [7 vermeld in artikel 12/1.3]7]6]4;
9° /1 [7 ...]7;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodemzichtbaar vanaf de openbare weg;
```

### flemish-permit-free-acts-decree-2010-07-16 p-198352833445d4dccfdc8429 (context by lk-e963c2fa-5587-4ba4-b16a-d2f8170b0c7a)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen;
[2 14° [6 gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken]6. [7 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]7;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.]2
----------
(1)<BVR 2014-01-17/15, art. 2, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 6, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 666, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2021-05-07/18, art. 38, 016; Inwerkingtreding : 08-07-2021>
(5)<BVR 2023-02-10/14, art. 13, 019; Inwerkingtreding : 02-10-2023>
(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>
(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>
(8)<BVR 2026-07-10/20, art. 14, 024; Inwerkingtreding : 05-09-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (cited by lk-e963c2fa-5587-4ba4-b16a-d2f8170b0c7a)

```text
Art. 2.2.De vrijstelling, vermeld in artikel 2.1, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden :
1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3
2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
3° het aantal woongelegenheden blijft ongewijzigd;
4° [3 ...]3
5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;
[5 6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn]5.
----------
(1)<BVR 2014-01-17/15, art. 3, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(3)<BVR 2016-07-15/42, art. 7, 008; Inwerkingtreding : 29-09-2016>
(4)<BVR 2024-06-07/26, art. 4, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 3, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 3. - Handelingen in, aan en bij andere gebouwen dan woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (context by lk-e963c2fa-5587-4ba4-b16a-d2f8170b0c7a)

```text
Art. 3.1.[2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen [5 in, aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen, die geen woningen zijn]5 :
1° [5 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]5;
2° [6 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
2/1° [6 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]6;
3° [6 zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]6;
4° [6 binnenverbouwingen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [1 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]1
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
[1 7° /1. open afsluitingen en toegangspoorten tot een hoogte van drie meter in een afgebakend zeehavengebied;]1
[5 7° /2 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [6 in de tuin, op een gevel of op een plat dak]6, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]5
8° [5 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [6 vermeld in artikel 12/1.3 van dit besluit]6]5]3;
[5 8° /1 het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter;]5
9° de plaatsing van seizoensgebonden, niet-overdekte terrassen bij horecazaken;
[1 10° [5 gebruikelijke technische constructies aan of op een gebouw, op voorwaarde dat ze niet meer dan drie meter boven de nok van het gebouw uitsteken]5. [6 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]6;
11° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen en barbecues;
```

### foreign-workers-act-1999-recopy-2026-12 p-bbf3ecfa50fbea22b71ef998 (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 78 van de Grondwet.
HOOFDSTUK II. - Definities en toepassingsgebied.
```

### foreign-workers-act-1999-recopy-2026-12 p-1764289d15457280d71c2d61 (cited by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Art. 2.Voor de toepassing van deze wet, dient te worden verstaan onder :
1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;
2° de minister : de minister van Tewerkstelling en Arbeid;
3° de bevoegde overheid : de overheid bevoegd krachtens artikel 6, § 1, IX, 3°, van de bijzondere wet van 8 augustus 1980 tot hervorming van de instellingen.
[1 4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van artikel 17, § 1, van het Verdrag tot oprichting van Europese Gemeenschap, en die geen persoon is die onder het Gemeenschapsrecht inzake vrij verkeer valt, als bepaald in artikel 2, punt 5, van de Schengengrenscode.]1
----------
(1)<W 2013-02-11/13, art. 12, 004; Inwerkingtreding : 04-03-2013>
Art. 2_DUITSTALIGE_GEMEENSCHAP.
Voor de toepassing van deze wet, dient te worden verstaan onder :
1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;
2° [2 ...]2
3° de bevoegde overheid : de overheid bevoegd krachtens artikel 6, § 1, IX, 3°, van de bijzondere wet van 8 augustus 1980 tot hervorming van de instellingen.
[1 4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van [2 artikel 20, lid 1, van het Verdrag betreffende de werking van de Europese Unie]2, en die geen persoon is die onder het Gemeenschapsrecht inzake vrij verkeer valt, als bepaald in artikel 2, punt 5, van de Schengengrenscode.]1
----------
(1)<W 2013-02-11/13, art. 12, 004; Inwerkingtreding : 04-03-2013>
(2)<DDG 2016-04-25/10, art. 42,1°,2°, 006; Inwerkingtreding : 01-01-2016>
```

### foreign-workers-act-1999-recopy-2026-12 p-b73cf61f936f7c85e56da364 (cited by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Art. 3. Deze wet is van toepassing op de buitenlandse werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld :
1° met buitenlandse werknemers : de buitenlandse onderdanen die anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;
2° met werkgevers : de personen die de onder 1° genoemde personen tewerkstellen.
Voor de toepassing van deze wet worden de schouwspelartiesten vermoed te zijn aangeworven met een arbeidsovereenkomst voor bedienden, tenzij het tegendeel wordt bewezen.
HOOFDSTUK III. - Arbeidsvergunning en arbeidskaart.
```

### foreign-workers-act-1999-recopy-2026-12 p-6046419608ca4a7175ee8239 (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Art. 4. § 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van de bevoegde overheid.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid.
§ 3. De Koning kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. De Koning kan, bij een in Ministerraad overlegd besluit, bepalen op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
Art. 4_VLAAMS_GEWEST.
§ 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid.
§ 3. De Koning kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. De Koning kan, bij een in Ministerraad overlegd besluit, bepalen op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
----------
(1)<DVR 2024-03-22/15, art. 3, 022; Inwerkingtreding : 01-10-2025>
Art. 4_DUITSTALIGE_GEMEENSCHAP.
```

### foreign-workers-act-1999-recopy-2026-12 p-be80bf939ec0633bff4ee6ac (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1999043045
Naar boven
Naar boven
```

### foreign-workers-act-1999-recopy-2026-12 p-3a08cf6df33510f06aa11d66 (cited by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Titel
1999012338
30 APRIL 1999. - Wet betreffende de tewerkstelling van buitenlandse werknemers. (NOTA: Opgeheven voor Brussels Hoofdstedelijk Gewest door <ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024> ) (NOTA : opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 09-07-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 21 mei 1999
Nummer: 1999012338
bladzijde: 17800
Dossiernummer: 1999-04-30/45
Inwerkingtreding : 1 juli 1999 (ART. A22)
Deze tekst wijzigt de volgende tekst:
1967072003
24 gearchiveerde versies
89 uitvoeringbesluiten
```

### foreign-workers-act-1999-recopy-2026-12 p-2fddd9f5fc0dcdf94d5123ef (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepaling.
```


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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at f169a6b89814efe926e0ae983d75e3502ab23c10"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.3,
  "detail": "run by the remote factory executor at f169a6b89814efe926e0ae983d75e3502ab23c10"
 }
]
```

## lk-345b8a0a-ac6e-4ba2-af68-5771576922ad

- inputSha256: `82282d755d8878bd70cbadb6fafe3c2e6c3a26cd83ca0c39530b4d9d67473430`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cf34630773a7a366b970c3f7 (context), flemish-heritage-government-decree-2014/p-094aa5d3b1d12073fa2f9e18 (cited), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (cited), flemish-heritage-government-decree-2014/p-372eff048513144bfb73cd84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-345b8a0a-ac6e-4ba2-af68-5771576922ad","kind":"obligation","title":"Heritage operating subsidy (article 10.1.44): the agency supervises the use and evaluates the subsidy","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-094aa5d3b1d12073fa2f9e18","versionId":"1553529","versionStart":"2026-12-03","quote":"Het agentschap voert het toezicht uit op het gebruik van de werkingssubsidie, vermeld in artikel 10.1.44, en evalueert de subsidie op momenten die zijn vastgelegd in het toekenningsbesluit, vermeld in artikel 10.1.48."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3528b61912dac75c02e06467","versionId":"1553519","versionStart":"2026-12-03","quote":"kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid."}],"actor":{"text":"The heritage agency","evidenceIds":["e1"]},"action":{"text":"Supervises the use of the operating subsidy and evaluates the subsidy.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is the operating subsidy of article 10.1.44, which the minister may grant on their own initiative to a foundation or association with legal personality whose regular work contributes to Flemish heritage policy.","evidenceIds":["e2"]}],"timing":[{"text":"The evaluation takes place at the moments set in the grant decision of article 10.1.48. The text sets no moments for the supervision.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.1.54, first paragraph (version 1553529, publisher start 2026-12-03, no end date). The publisher dates are not a verified effective period.","The fifth paragraph lets the agency take all measures it considers necessary for the supervision and evaluation; that power is not stated as a rule here. Arts. 10.1.44 to 10.1.55 were inserted by the decree of 16 October 2026 (Belgian Official Gazette of 23 November 2026). According to the Codex Vlaanderen website, read on 24 December 2026, that decree applies from 3 December 2026 and contains no transitional rule for subsidies already granted. The decree is not archived, so this is unverified.","LR5 improvement 2026-12-23: split from the compound record lk-0b160003-a110-4e16-8016-00000000e165, which joined separately amendable rules. This record states only the supervision and evaluation by the agency (article 10.1.54, first paragraph). The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000e165","evidenceIds":["e1"],"note":"One-rule successor: the supervision and evaluation by the agency (article 10.1.54, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen versions of Arts. 10.1.54 and 10.1.44. According to the Codex Vlaanderen website (not archived), the decree of 16 October 2026 newly inserted these articles from this date, so no earlier version applied."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-35e6632a-8382-4615-93ea-23d3f29f188b

- inputSha256: `536b9570137c9ac52712058ce4f24e8b4f349beffc6259150a0239808780244c`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-2810d4244fa75833f90fb5bd (context), royal-decree-2024-07-17/p-b9d6773462014da9695788aa (cited), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (context), rsz-withholding-contractors-clients-notice/p-842ff44eb86faa0df38fb5f9 (context), rsz-withholding-contractors-clients-notice/p-3b47ea8befe15ace3cfdb5c0 (cited), rsz-withholding-contractors-clients-notice/p-1d100a31c61619d1b7775d90 (context), rsz-withholding-contractors-clients-notice/p-3607327f989652af0f0cda81 (context), rsz-withholding-contractors-clients-notice/p-45b42e3806f7a33108c54560 (cited), rsz-withholding-contractors-clients-notice/p-85f1c8ef13552b5c7be1d1cf (context), royal-decree-2024-07-17/p-766c0766bd9dd4bf0b59f471 (context), royal-decree-2024-07-17/p-2dd29c1cbcebe8f1d9358d0a (cited), royal-decree-2024-07-17/p-add1de60db2972367b73b541 (context), royal-decree-2024-07-17/p-f0991cc899676379ce52ffa8 (cited), royal-decree-2024-07-17/p-125f455513a26d5cf6a4e462 (context), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context), rsvz-withholding/p-c3fc03a5300664c21c6d5630 (context), rsvz-withholding/p-1240245f018e3618a0ddb72c (cited), rsvz-withholding/p-9bddda8c5a96cc9e748a5eaf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35e6632a-8382-4615-93ea-23d3f29f188b","kind":"obligation","title":"Data that must accompany a withholding transfer to RSVZ: enterprise number, invoice date, number, amount excluding VAT and an invoice copy","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"Gelijktijdig met de in het eerste lid bedoelde overschrijving, bezorgt degene, die de inhouding moet doorvoeren, aan het Rijksinstituut alle inlichtingen nodig voor de aanrekening van die storting, te weten:"},{"id":"e2","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- het ondernemingsnummer van de in het vorige lid bedoelde aannemer of onderaannemer;"},{"id":"e3","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking heeft en"},{"id":"e4","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- een afschrift van de factuur waarop de inhouding betrekking heeft."},{"id":"e5","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"Het Rijksinstituut kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen"},{"id":"e6","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3b47ea8befe15ace3cfdb5c0","quote":"Wanneer u de webapplicatie CheckInhoudingsplicht of de webservice BillRetainment consulteert ter"},{"id":"e7","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3b47ea8befe15ace3cfdb5c0","quote":"Vermeld deze gestructureerde mededeling bij de betaling van de inhouding"},{"id":"e8","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-45b42e3806f7a33108c54560","quote":"moeten nagaan of hun aannemers of onderaannemers sociale schulden hebben (bij RSZ, PDOK/FBZB,"},{"id":"e9","sourceId":"royal-decree-2024-07-17","passageId":"p-2dd29c1cbcebe8f1d9358d0a","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e10","sourceId":"royal-decree-2024-07-17","passageId":"p-f0991cc899676379ce52ffa8","quote":"Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023."},{"id":"e11","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."},{"id":"e12","sourceId":"rsvz-withholding","passageId":"p-1240245f018e3618a0ddb72c","quote":"De inhoudingsplicht in het sociaal statuut van de zelfstandigen zal van toepassing zijn vanaf 30 oktober 2026."}],"actor":{"text":"The party that must apply the withholding (art. 53bis/2, second paragraph).","evidenceIds":["e1"]},"action":{"text":"Provides RSVZ with the information needed to allocate the transfer: the contractor's or subcontractor's enterprise number, the invoice date, number and amount excluding VAT, and a copy of the invoice.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"RSVZ may, where appropriate, ask for additional information or documents showing that the withholding was applied correctly (third paragraph).","evidenceIds":["e5"]},{"text":"Guidance (RSZ notice, INSTRUCTION; differs from this law text): for the social part, which in the notice includes RSVZ debts, the payer prepares the payment in Check Inhoudingsplicht or BillRetainment and states the structured communication obtained with the payment; the notice does not mention sending invoice data or an invoice copy to RSVZ.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Simultaneously with the transfer of the withheld amount.","evidenceIds":["e1"]}],"limitations":["Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","Art. 3 of the decree ties its entry into force to chapter 1 of title 5 of the Programme Act of 22 December 2023, which starts on 1 July 2024 at the latest (art. 77 of that Act); the Justel header states 1 July 2024. That is the legal start. In practice, the RSVZ website (`rsvz-withholding`, guidance) says that the withholding applies from 30 October 2026.","The decree states no channel or format for sending this information. RSZ guidance (`rsz-withholding-contractors-clients-notice`, INSTRUCTION) routes the RSVZ part through RSZ's payment preparation and structured communication (new condition). The OpenAPI description v2.1 (`rsz-withholding-billretainment-rest-openapi-v2`, INSTRUCTION) is archived but its YAML member is not indexed, so it cannot be quoted; read directly, it describes a search for 1 to 200 enterprise identifiers and a payment preparation that takes the orderer, the contractor and invoice data (identifier, date, amount in eurocents) and returns a structured communication with the social withholding percentage. No saved text says that this preparation fulfils art. 53bis/2, and none mentions the invoice copy. RSVZ's own guidance was not checked for the channel.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: RSZ's notice and the (unquoted) BillRetainment OpenAPI v2.1 were read for the channel; they cover invoice number, date and amount through the payment preparation but not the invoice copy, and they send the payment to RSZ's account (register conflict 24). The legal start and the later start that RSVZ applies are given in the date note. Claims from the decree unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e9","e10","e11","e12"],"note":"Legal start of the decree. Art. 3 lets it start on the same day as title 5, chapter 1, of the Programme Act of 22 December 2023, and art. 77 of that Act sets 1 July 2024 as the latest date; Justel shows 1 July 2024. The archived copy shows no later amendment for the quoted parts of Art. 2. Guidance: the RSVZ website says that the withholding applies from 30 October 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71

- inputSha256: `e9fb3cd8225ac817fe36ee36debb2a2cd3846bc8974efc8f66e35ba8022e54be`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8a7a49bdc140e03c56767424 (context), flemish-heritage-government-decree-2014/p-d77919e2dd92b0c4e63bd22f (cited), flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (context), flemish-heritage-government-decree-2014/p-b5c78c37a7f6e849c665a572 (context), flemish-heritage-government-decree-2014/p-1c8418d57d659b261990bdb2 (cited), flemish-heritage-government-decree-2014/p-6edf155aba8b5f496e6a820b (cited), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context), flemish-heritage-government-decree-2014/p-f4a8fd9f820797d657e666aa (cited), flemish-heritage-government-decree-2014/p-1215e3a1308454601fa32964 (context), flemish-heritage-government-decree-2014/p-529aad8212086a9a778037f1 (context), flemish-heritage-government-decree-2014/p-80513826d57eb928397caffd (cited), flemish-heritage-government-decree-2014/p-ceb0692427a7f212f24e3c8b (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (cited), flemish-heritage-government-decree-2014/p-5e6a61260ee2c3beed4d76ce (context), flemish-heritage-government-decree-2014/p-86a085268bce9be2faa47954 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71","kind":"financial","title":"Increased heritage premium of 60% for six categories of protected heritage","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"3° onderwijsgebouwen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"Voor de verhoogde erfgoedpremie voor erkend of te ontwikkelen open erfgoed, vermeld in artikel 11.2.10, eerste lid, 6°, gelden de volgende bijkomende voorwaarden:"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f4a8fd9f820797d657e666aa","versionId":"1553531","versionStart":"2026-12-03","quote":"2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen."},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw."},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging."},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;"},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9eab03632a41c60c0d8d7f41","versionId":"1497978","versionStart":"2025-01-01","quote":"28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert."},{"id":"e16","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"1° in het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, leidt de ontwikkeling ervan tot een erkenning binnen een termijn van zes jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dit goed werd ingediend;"},{"id":"e17","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"2° de locatie blijft voldoen aan de erkenningsvoorwaarden voor open erfgoed, vermeld in artikel 8.4.1, gedurende een periode van twaalf jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dat goed is ingediend. In het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, gaat die termijn in vanaf het moment van de erkenning als open erfgoed;"},{"id":"e18","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c8418d57d659b261990bdb2","versionId":"1361427","versionStart":"2019-01-01","quote":"3° gedurende de periode van twaalf jaar, vermeld in punt 2°, is de locatie minstens vijftig dagen en driehonderd uur per jaar opengesteld. In het geval van artikel 8.1.4, § 2, derde lid, gelden de afwijkende openstellingsvoorwaarden, vermeld in het goedgekeurde beheersplan;"},{"id":"e19","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6edf155aba8b5f496e6a820b","versionId":"1361427","versionStart":"2019-01-01","quote":"§ 2. In geval van overmacht en na gemotiveerd verzoek kan het agentschap afwijkingen toestaan op de termijnen vermeld in paragraaf 1, 1° en 2°."}],"actor":{"text":"Beneficiary of a heritage premium for property in one of the six listed categories","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Receives an increased heritage premium of 60% of the accepted cost estimate, excluding VAT, for the management of the property or for works or services to or in it.","evidenceIds":["e1"]},"conditions":[{"text":"The property falls in at least one of six alternative categories: (1) protected monuments intended for a recognised religion, but Roman Catholic buildings other than cathedrals only if a current church policy plan designates them for a use other than worship (valorisation, shared use, secondary use or a new use); (2) protected property owned by a municipality, autonomous municipal company, OCMW, welfare association or housing company that has a public function, unless its main use is commercial or another use that generates economic returns; a building intended for worship must also meet the conditions of category 1; (3) educational buildings, meaning property that is exempt from property tax (onroerende voorheffing) because of its educational use; (4) mills protected as a monument that are able to grind and are open to the public; (5) ZEN heritage as stated in an approved management plan, meaning protected property, heritage landscapes or independent parts of them that can have no decisive economic use or whose management generates none; (6) recognised open heritage, or heritage being developed into open heritage along the development path in the management plan.","evidenceIds":["e2","e3","e4","e5","e6","e7","e14","e15"]},{"text":"Public function in category 2 means open to the public or meant for common use, even if access is limited to one or more specific categories of persons. Zones accessible only to employees do not count.","evidenceIds":["e8"]},{"text":"For open heritage (category 6), article 11.2.11 adds conditions: heritage under development is recognised as open heritage within six years, starting on the day after the first application for an increased premium was filed; the location keeps meeting the recognition conditions for twelve years, starting on the day after that first application or, for heritage under development, from the recognition; and during those twelve years it is open at least fifty days and three hundred hours a year, unless different opening terms in the approved management plan apply (article 8.1.4, § 2, third paragraph).","evidenceIds":["e9","e16","e17","e18"]}],"exceptions":[{"text":"For a heritage premium via call, the call may set different premium percentages.","evidenceIds":["e10"]},{"text":"In case of force majeure and on a reasoned request, the agency can allow deviations from the six-year and twelve-year terms for open heritage.","evidenceIds":["e19"]}],"quantities":[{"text":"60% of the accepted cost estimate, excluding VAT.","evidenceIds":["e1"]},{"text":"Under the standard procedure, at most EUR 250,000, excluding VAT, of the accepted cost estimate counts. The minister may lower this maximum, but not below EUR 50,000, excluding VAT. Admissible applications filed before such a decision keep the earlier maximum.","evidenceIds":["e11","e12","e13"]}],"limitations":["Draft reading of archived Article 11.2.10. (Codex version 1497983; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","No ministerial decision that lowers the maximum cost estimate is archived, so the maximum now in use is UNKNOWN. The decrees behind the present versions of articles 11.2.10 and 11.2.27/2 are not archived, so the following is unverified (Codex Vlaanderen website, read on 24 December 2026). The version of article 11.2.10 from 1 January 2025 comes from article 5 of the decree of 26 January 2024, which replaced point 1° (religious buildings) and has no transitional rule for applications; how applications filed before 2025 are treated is UNKNOWN. The version of article 11.2.27/2 from 3 December 2026 comes from article 3 of the decree of 16 October 2026, which only deleted the words \"uiterlijk op 1 oktober\"; earlier calls could therefore already set different percentages.","Article 11.2.11 also provides for repayment if the open-heritage conditions are not met; that rule is not stated here. The difference in cost base between the two procedures is in lk-89c13456-a739-4959-83cc-033e6f04e107. Negative scenario: a protected town hall let mainly as a commercial venue is outside category 2. A school or training building without a property-tax exemption on the ground of its educational use is outside category 3.","Other limits are not stated here. The standard procedure has a ceiling of EUR 500,000 in accepted cost estimates over five consecutive years (article 11.2.14, lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60). Article 11.1.1 (p-23f7b6b1cba91cf89d82053b) excludes some property from all premiums, such as property owned by the Flemish government or a province, with a derogation for, among others, cathedrals and educational buildings. The tax-exemption rules for educational property were not read.","This record is not split, because it states one rate with alternative categories."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.27/2 (different percentages in a call), the latest version start among the quoted passages. The increased premium itself is in Art. 11.2.10, whose archived version starts on 1 January 2025, so this date is later than the start of the rate. An earlier version may have applied before 3 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-86cf34a6-de70-4033-911b-b50528c75abc

- inputSha256: `5e59d1843663ba7f2984025aa858a99722fbceaef7984153f972ed0ab3f647cd`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cf34630773a7a366b970c3f7 (context), flemish-heritage-government-decree-2014/p-094aa5d3b1d12073fa2f9e18 (cited), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (cited), flemish-heritage-government-decree-2014/p-372eff048513144bfb73cd84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86cf34a6-de70-4033-911b-b50528c75abc","kind":"financial","title":"Heritage operating subsidy (article 10.1.44): proportional reduction if total proven costs are lower than the total subsidies granted","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-094aa5d3b1d12073fa2f9e18","versionId":"1553529","versionStart":"2026-12-03","quote":"Als het totaal van de aangetoonde kosten in de stavingstukken lager is dan het totaal van de toegekende subsidies, wordt de werkingssubsidie, vermeld in artikel 10.1.44, met toepassing van dit besluit proportioneel verminderd ten opzichte van het totaal van de aangetoonde kosten, en worden te veel uitbetaalde bedragen teruggevorderd."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3528b61912dac75c02e06467","versionId":"1553519","versionStart":"2026-12-03","quote":"kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid."}],"actor":{"text":"The authority that settles the operating subsidy (the text is passive and names no body)","evidenceIds":["e1"]},"action":{"text":"Reduces the operating subsidy proportionally in relation to the total proven costs, and recovers the amounts paid in excess.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is the operating subsidy of article 10.1.44, which the minister may grant on their own initiative to a foundation or association with legal personality whose regular work contributes to Flemish heritage policy.","evidenceIds":["e2"]},{"text":"The total of the costs proven in the supporting documents is lower than the total of the subsidies granted.","evidenceIds":["e1"]}],"quantities":[{"text":"The comparison is between the total proven costs and the total of the subsidies granted, not only this operating subsidy.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.1.54, fourth paragraph (version 1553529, publisher start 2026-12-03, no end date). The publisher dates are not a verified effective period.","The text gives no formula beyond 'proportionally' and does not say which other subsidies count in the total. Arts. 10.1.44 to 10.1.55 were inserted by the decree of 16 October 2026 (Belgian Official Gazette of 23 November 2026). According to the Codex Vlaanderen website, read on 24 December 2026, that decree applies from 3 December 2026 and contains no transitional rule for subsidies already granted. The decree is not archived, so this is unverified.","LR5 improvement 2026-12-23: split from the compound record lk-0b160003-a110-4e16-8016-00000000e167, which joined separately amendable rules. This record states only the proportional reduction (article 10.1.54, fourth paragraph). The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000e167","evidenceIds":["e1"],"note":"One-rule successor: the proportional reduction (article 10.1.54, fourth paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen versions of Arts. 10.1.54 and 10.1.44. According to the Codex Vlaanderen website (not archived), the decree of 16 October 2026 newly inserted these articles from this date, so no earlier version applied."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f

- inputSha256: `f2d7b036fa3ce45c5f5c852a1836f6df8ecfcbfec6afc4d0e8e9268ccfb26bf2`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-e8b754d48c2aa852b8571177 (context), wellbeing-at-work-code-2017/p-590d811bb7f959bea4015f85 (cited), wellbeing-at-work-code-2017/p-d4c4dcb1394b6e86249d2113 (cited), wellbeing-at-work-code-2017/p-5de9fe4d88a0d065c5d71d32 (cited), wellbeing-at-work-code-2017/p-0792e1ebd0bf8b133f3d053e (cited), wellbeing-at-work-code-2017/p-095414f025812e544cda3f0c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f","kind":"obligation","title":"The report of an expert investigating a serious work accident follows the methodology of annex I.6-4: victim identification data appear only in rubric III and nowhere else in the report, causes are classified as primary, secondary and tertiary, the expert keeps to the facts and may not use the analysis to designate culprits, recommendations are split into material and organisational measures in the prevention hierarchy, with a cost estimate for the material measures, and the report may not be disclosed beyond the recipients named by the Welfare Act (Codex annex I.6-4)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"Lastenboek houdende methodiek tot invullen van het verslag bedoeld in artikel I.6-10, eerste lid]1"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"In het verslag mogen de overige rubrieken geen gegevens bevatten die de identificatie van de slachtoffers mogelijk maken."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"Gedetailleerde beschrijving van de plaats van het EAO, liefst met bijhorend fotomateriaal"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"Deze rubriek bevat de primaire, secundaire, tertiaire en eventueel verdere oorzaken van het ongeval."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"De deskundige dient zich bij de analyse louter aan de feiten te houden en mag zijn analyse niet gebruiken om schuldigen aan te wijzen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"De deskundige dient bij het formuleren van zijn aanbevelingen deze op te splitsen in twee groepen : materi"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"le maatregelen betreft, dient de deskundige een kostenraming voor de werkgever(s) toe te voegen. Voor deze kostenraming volstaat een orde van grootte."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"houden in dat het de deskundige verboden is het verslag of delen ervan mee te delen aan derden"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"de deskundige verifieert of er voorafgaand aan het ernstig arbeidsongeval zich soortgelijke - al dan niet ernstige - arbeidsongevallen en/of incidenten hebben voorgedaan"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"hiermee wordt bedoeld het nummer waaronder de externe deskundige bij de algemene directie TWW geregistreerd is."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"in de volgorde van de hi"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"rarchie zoals vastgelegd in artikel I.2-7 en conform de algemene preventiebeginselen, zoals die zijn vastgesteld in de wet."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"Hierbij hoort ook een overzichtsplan of schets van de ongevalplaats"}],"actor":{"text":"The expert who drafts the report on a serious work accident referred to in art. I.6-10 (an external expert registered with the general directorate TWW).","evidenceIds":["e1","e11"]},"action":{"text":"Fill in the report following annex I.6-4: identify victims only in rubric III; describe the accident place (preferably with photos) and add an overview plan or sketch; check for earlier similar accidents or incidents; list primary, secondary and tertiary causes; stick to facts without designating culprits; give material and organisational recommendations in the order of the prevention hierarchy of art. I.2-7, with an order-of-magnitude cost estimate for the material measures; do not disclose the report to third parties other than those named in art. 94quater, 3° of the Welfare Act.","evidenceIds":["e2","e3","e4","e5","e6","e12","e13","e7","e8","e9","e15"]},"timing":[{"text":"The annex heading was replaced by the royal decree of 12 May 2024, in force 20 June 2024.","evidenceIds":["e10"]}],"limitations":["Research package rq-476c5312c81a4d2bf6bedccd635ec521. Passages cited: p-590d811bb7f959bea4015f85, p-d4c4dcb1394b6e86249d2113, p-5de9fe4d88a0d065c5d71d32, p-0792e1ebd0bf8b133f3d053e.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Welfare Act arts. 94ter to 94quinquies were not read; arts. I.6-9 and I.6-10 were read as context (the inspector appoints the expert from a list; the expert investigates and reports following annex I.6-4); who must call in an expert and when was not established here. Existing proposition lk-6d62c761-8987-439a-b6eb-4a9cfdd507a2 covers the duty to report and investigate serious accidents. For Flie: an incident record should keep the victim's identity apart from the cause analysis and photos, matching this design.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NI.6-4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-cf34630773a7a366b970c3f7 (context by lk-345b8a0a-ac6e-4ba2-af68-5771576922ad, lk-86cf34a6-de70-4033-911b-b50528c75abc)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, verbindt zich ertoe om op elk moment, op eigen initiatief, ook buiten de rapporteringsdata en rapporteringsverplichtingen, vermeld in artikel 10.1.54 de Vlaamse overheid te informeren over dreigende afwijkingen ten opzichte van het toekenningsbesluit.
```

### flemish-heritage-government-decree-2014 p-094aa5d3b1d12073fa2f9e18 (cited by lk-345b8a0a-ac6e-4ba2-af68-5771576922ad, lk-86cf34a6-de70-4033-911b-b50528c75abc)

```text
Het agentschap voert het toezicht uit op het gebruik van de werkingssubsidie, vermeld in artikel 10.1.44, en evalueert de subsidie op momenten die zijn vastgelegd in het toekenningsbesluit, vermeld in artikel 10.1.48.
Als het agentschap vaststelt dat de begunstigde de voorwaarden in de toekenningsbeslissing niet naleeft of de werkingssubsidie, vermeld in artikel 10.1.44, aanwendt voor andere doelstellingen dan waarvoor ze is toegekend conform het toekenningsbesluit, zal de subsidie integraal worden ingetrokken, worden nog niet uitbetaalde delen ingehouden en worden reeds uitbetaalde bedragen teruggevorderd.
Als de begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, geen verantwoording kan geven over een deel van die subsidie, betaalt het agentschap dat deel niet uit en vordert het agentschap de te veel uitbetaalde bedragen terug.
Als het totaal van de aangetoonde kosten in de stavingstukken lager is dan het totaal van de toegekende subsidies, wordt de werkingssubsidie, vermeld in artikel 10.1.44, met toepassing van dit besluit proportioneel verminderd ten opzichte van het totaal van de aangetoonde kosten, en worden te veel uitbetaalde bedragen teruggevorderd.
Het agentschap kan alle maatregelen nemen die het noodzakelijk acht om het toezicht en de evaluatie uit te voeren.
```

### flemish-heritage-government-decree-2014 p-1b1d244964c072d9c121ce92 (context by lk-345b8a0a-ac6e-4ba2-af68-5771576922ad, lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71, lk-86cf34a6-de70-4033-911b-b50528c75abc)

```text
De opbouw van reserve met de werkingssubsidie, vermeld in artikel 10.1.44 van dit besluit, gebeurt conform artikel 72 van het besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019.
```

### flemish-heritage-government-decree-2014 p-0ac0c9d5859e2ebfe4c8210b (context by lk-345b8a0a-ac6e-4ba2-af68-5771576922ad, lk-86cf34a6-de70-4033-911b-b50528c75abc)

```text
De premienemer dient een premiedossier voor de erfgoedpremie via oproep schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap voor de uiterste indieningsdatum vermeld in de oproep.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier, dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of de vereniging;
9° alle relevante documenten over de aanstelling van de ontwerper, of de motivatie waarom er geen ontwerper hoeft te worden aangesteld;
10° in voorkomend geval, de bijkomende documenten die zijn opgesomd in de dossiersamenstelling in de oproep;
In de oproep bepaalt de minister de nadere regels voor de inhoud en de uiterste indieningsdatum voor het premiedossier.
```

### flemish-heritage-government-decree-2014 p-3528b61912dac75c02e06467 (cited by lk-345b8a0a-ac6e-4ba2-af68-5771576922ad, lk-86cf34a6-de70-4033-911b-b50528c75abc)

```text
Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid.
De volgende rechtspersonen komen ongeacht hun rechtsvorm niet in aanmerking:
1° de Belgische staat, federale instellingen en andere deelstaten dan de Vlaamse overheid;
2° de Vlaamse overheid;
3° een provincie of een autonoom provinciebedrijf;
4° een gemeente;
5° de erkende Vlaamse Erfgoednetwerken die zijn erkend conform het decreet van 23 november 2023 over Vlaamse erfgoednetwerken;
6° de erkende onroerenderfgoedgemeenten, de erkende intergemeentelijke onroerenderfgoeddiensten en de erkende onroerenderfgoeddepots, die zijn erkend conform het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-372eff048513144bfb73cd84 (context by lk-345b8a0a-ac6e-4ba2-af68-5771576922ad, lk-86cf34a6-de70-4033-911b-b50528c75abc)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, kan toegekend worden voor een periode van minimaal een jaar en maximaal vijf jaar.
```

### royal-decree-2024-07-17 p-2810d4244fa75833f90fb5bd (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Artikel 1. Artikel 42, derde lid, van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen wordt aangevuld met een bepaling, luidende:
"- in geval van de toepassing van de inhoudingsplicht conform artikel 15/1 van het koninklijk besluit nr. 38: de dag waarop het bedrag bedoeld in artikel 15/1, § 6, van het koninklijk besluit nr. 38 op het krediet van de bankrekening van het Rijksinstituut werd gebracht.".
```

### royal-decree-2024-07-17 p-b9d6773462014da9695788aa (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 2. Hoofdstuk IIbis van hetzelfde besluit, opgeheven bij besluit van 15 december 2019, wordt hersteld als volgt:
"HOOFDSTUK IIbis. Bepalingen omtrent de inhoudingsplicht en de gegevensverwerking in de strijd tegen sociale fraude.
Afdeling 1. - Inleidende bepaling
Art. 53bis/1. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° "de aannemer": de aannemer bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38;
2° "de onderaannemer": de onderaannemer bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38;
3° "sociale schulden": de sociale schulden bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38.
Afdeling 2. - Inhoudingsplicht
Onderafdeling 1. - Modaliteiten van de overschrijving
Art. 53bis/2. De betaling van het bedrag dat conform artikel 15/1, § 6, van het koninklijk besluit nr. 38 wordt ingehouden, gebeurt op hetzelfde tijdstip als de betaling aan de aannemer of onderaannemer en uitsluitend door overschrijving op de bankrekening van het Rijksinstituut.
Gelijktijdig met de in het eerste lid bedoelde overschrijving, bezorgt degene, die de inhouding moet doorvoeren, aan het Rijksinstituut alle inlichtingen nodig voor de aanrekening van die storting, te weten:
- het ondernemingsnummer van de in het vorige lid bedoelde aannemer of onderaannemer;
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking heeft en
- een afschrift van de factuur waarop de inhouding betrekking heeft.
Het Rijksinstituut kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit moet blijken dat het bepaalde in artikel 15/1, § 6, van het koninklijk besluit nr. 38 correct werd toegepast.
Onderafdeling 2. - Toewijzing aan en verdeling onder de sociale verzekeringsfondsen van het overgeschreven bedrag
Art. 53bis/3. § 1. Indien het overgeschreven bedrag gelijk is aan of meer bedraagt dan het bedrag van de sociale schulden verschuldigd door de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, gebeurt de overschrijving als volgt:
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving naar dat sociaal verzekeringsfonds, ten belope van het bedrag van de sociale schulden.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds ten belope van het bedrag van de sociale schulden bij dat sociaal verzekeringsfonds.
§ 2. Indien het overgeschreven bedrag minder bedraagt dan het bedrag van de sociale schulden verschuldigd door de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, gebeurt de overschrijving als volgt:
```

### royal-decree-2024-07-17 p-443122627e71cf3172e5c7c5 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving van het ontvangen bedrag naar dat sociaal verzekeringsfonds.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds naar evenredigheid van het bedrag van zijn vordering.
§ 3. De overschrijving bedoeld in de vorige paragrafen gebeurt door het Rijksinstituut binnen de 10 werkdagen na ontvangst van de bedragen en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid. Deze termijn wordt met tien werkdagen verlengd indien het Rijksinstituut bijkomende inlichtingen of de voorlegging van documenten opvraagt overeenkomstig artikel 53bis/2, derde lid.
Onderafdeling 3. - Teruggave van het overgeschreven bedrag
Art. 53bis/4. § 1. Indien het overgeschreven bedrag niet of niet volledig wordt aangewend voor de aanzuivering van de sociale schulden, geeft het Rijksinstituut de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, daarvan kennis binnen een termijn van twee maanden te rekenen vanaf de ontvangst van het overgeschreven bedrag en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid.
Deze kennisgeving vermeldt de mogelijkheid en de modaliteiten voor de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd om een aanvraag tot teruggave van het overschot van de overgeschreven bedragen in te dienen.
De aanvraag tot teruggave geschiedt door middel van een formulier waarvan het model wordt vastgesteld door het Rijksinstituut.
Het formulier vermeldt:
- de naam, het adres, het ondernemingsnummer en rekeningnummer van degene in wiens hoofde de inhouding werd doorgevoerd en
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking had.
§ 2. Het in de eerste paragraaf bedoelde bedrag wordt zo snel mogelijk en uiterlijk binnen een termijn van twee maanden te rekenen vanaf de regelmatig ingediende aanvraag tot teruggave, door het Rijksinstituut aan de aanvrager overgemaakt op het door hem meegedeelde rekeningnummer.
Deze termijn kan evenwel niet aanvangen wanneer er een gerechtelijk onderzoek, een strafprocedure of een inspectieonderzoek lopende is.
Afdeling 3. - Gegevensverwerking
Art. 53bis/5. Voor de toepassing van de artikelen 15/1, 17bis, § § 1ter, 1quater en 1quinquies, 23bis/1, 23bis/2 en 23bis/3, van het koninklijk besluit nr. 38 neemt het Rijksinstituut de rol op van verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening (EU) 2016/679 van het Europees parlement en de raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) van de gegevens waarover zij beschikken of die haar worden meegedeeld krachtens artikel 5, § 1, van dezelfde verordening.".
```

### rsz-withholding-contractors-clients-notice p-842ff44eb86faa0df38fb5f9 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Fiscaal luik FOD Financiën 15% Het bedrag van de
inhouding op een factuur
RSZ en/of Fonds
35% (excl. btw) is beperkt tot
Sociaal luik (PDOK/FBZB)
maximaal 50% voor beide
RSVZ 15% luiken.
U kunt deze gegevens ook op een grotere schaal, voor een lijst van ondernemingen, raadplegen via
de webservice BillRetainment.
De controle van de sociale en fiscale situatie van een onderneming voor geviseerde activiteiten moet
worden uitgevoerd op het moment van de ondertekening van het contract en bij elke betaling van
een factuur.
b. Mogelijke resultaten bij het raadplegen van sociale en fiscale schulden
• Groen scherm/noObligation: de situatie is in orde, dus er moet geen inhouding op de factuur
worden toegepast;
• Rood scherm/Obligation: de situatie is niet in orde, dus de inhouding op de factuur moet worden
toegepast volgens het weergegeven percentage;
• Grijs scherm/NotInDomain: de informatie wordt opgevraagd voor een onderneming die niet onder
het toepassingsgebied valt, er moet dus geen inhouding op de factuur worden toegepast;
• Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens,
```

### rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0 (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
probeer het later opnieuw.
6 De administratieve boetes voor laattijdige en valse aansluiting en de eventueel gemaakte kosten zullen in een latere fase worden behandeld.
5
c. Voorbereiding van de inhouding en betaling
Voor het sociale luik:
Wanneer u de webapplicatie CheckInhoudingsplicht of de webservice BillRetainment consulteert ter
verificatie van de verplichting tot inhouding op factuur, kan u de betaling van de inhouding voor sociale
schulden voorbereiden. Nadat u alle stappen heeft doorlopen, krijgt u een gestructureerde
mededeling. Vermeld deze gestructureerde mededeling bij de betaling van de inhouding, zodat de
betaling automatisch verwerkt kan worden en de situatie van de betrokken onderneming sneller
bijgewerkt kan worden.
De inhouding op factuur voor het sociale luik moet onmiddellijk, op hetzelfde moment als de betaling
van de factuur, gestort worden op de daarvoor bedoelde rekening ‘Inhoudingen’: BE76 6790 0001 9295;
BIC: GEBABEBB. De onderneming waarop de inhouding op factuur van toepassing is, ontvangt via e-
Box Enterprise of per post een melding van uw inhouding op factuur.
Voor het fiscale luik:
Wanneer de inhoudingsplicht op factuur voor fiscale schulden wordt weergegeven, moet een
inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw) en rechtstreeks
worden overgemaakt aan de FOD Financiën, Algemene Administratie van de Inning en Invordering,
Inningscentrum (IBAN : BE63 6792 0036 4008 - BIC : GEBABEBB).
```

### rsz-withholding-contractors-clients-notice p-1d100a31c61619d1b7775d90 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Meer informatie over de procedure inzake het toepassen van de inhoudingsplicht in het geval van
fiscale schulden kan u terugvinden op de website van de FOD Financiën. Gebruik de mededeling
vermeld in het attest dat door de FOD Financiën wordt afgeleverd.
d. Geldigheidsduur en bijwerking van het statuut
De gepubliceerde statuten voor sociale en fiscale schulden worden maandelijks bijgewerkt op elke
vrijdag die volgt op de laatste donderdag van de maand.
Het statuut dat aangeeft dat de inhouding niet verplicht is (groen/noObligation) en het statuut dat
aangeeft dat de onderneming niet onder het toepassingsgebied valt (grijs/NotInDomain) worden
steeds vergezeld van een geldigheidsdatum die verstrijkt bij de volgende maandelijkse bijwerking.
Het statuut dat aangeeft dat de inhouding wel verplicht is (rood/Obligation), is steeds geldig op het
moment van de consultatie. Ondernemingen die sociale of fiscale schulden hebben, kunnen deze
namelijk op gelijk welk ogenblik vereffenen of een uitstel van betaling verkrijgen dat nauwkeurig
nageleefd wordt.
e. Attest voor het beperken van de inhouding op factuur
Voor het sociale luik:
De artikelen 30bis en 30ter § 4 lid 6 en 7 bepalen dat wanneer er een inhoudingsplicht is op de factuur
en het bedrag van deze factuur hoger ligt dan of gelijk is aan € 7.143,00, de betrokken aannemer of
onderaannemer van de RSZ een attest kan verkrijgen waarin verduidelijkt wordt wat het bedrag van
de sociale schulden is zodat desgevallend de inhouding beperkt wordt tot het bedrag van de sociale
schulden die bestaan op het ogenblik van de betaling van de factuur.
```

### rsz-withholding-contractors-clients-notice p-3607327f989652af0f0cda81 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
volgnummer voor het contract) de onderaannemers via de webapplicatie kunnen toevoegen.
Een handleiding voor het aanmaken, invullen, of raadplegen van de ‘Aangifte van Werken’ is
beschikbaar op de portaalsite van de Sociale Zekerheid.
b. Sancties bij het niet of laattijdig aangeven van werken
De aannemer die de verplichting om werken te melden niet naleeft, is aan de RSZ een som verschuldigd
die gelijk is aan 5% van het totale bedrag van de werken, exclusief btw, die niet gemeld werden.
De onderaannemer die nalaat om aan de aannemer schriftelijk te signaleren dat hij een beroep doet
op één of meerdere onderaannemers is zelf aan de RSZ een som verschuldigd die gelijk is aan 5% van
het totale bedrag van de werken, exclusief btw, die hij toevertrouwd heeft aan de eigen
onderaannemer(s).
Indien de som die van de aannemer gevorderd wordt, veroorzaakt werd door een fout van een
onderaannemer, wordt deze som verminderd met het bedrag dat door de betrokken onderaannemer
voor deze fout daadwerkelijk betaald werd aan de RSZ.
4Indien het om werken gaat die oorspronkelijk aan de voorwaarden voor de vrijstelling van melding beantwoordden maar in de loop van de uitvoering van
de werken één van de voorwaarden voor de uitzondering aangeduid in punt II) niet meer wordt nageleefd, moet de aannemer de RSZ onmiddellijk van het
bestaan van deze werken op de hoogte brengen. De elektronische aangifte biedt de mogelijkheid om aan te duiden dat bij de aanvang der werken de
beide voorwaarden om van de aangifte der werken te worden vrijgesteld, vervuld waren. Deze procedure zal het mogelijk maken om de aangifte van
werken niet te beschouwen als zijnde te laat gebeurd.
3
III. Verplichting tot inhouding op factuur
```

### rsz-withholding-contractors-clients-notice p-45b42e3806f7a33108c54560 (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
1. Begrippen
a. Verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de geviseerde activiteiten (laten) uitvoeren,
moeten nagaan of hun aannemers of onderaannemers sociale schulden hebben (bij RSZ, PDOK/FBZB,
of RSVZ) of fiscale schulden (bij FOD Financiën). Als dat het geval is, moeten zij een bepaald
percentage van het bedrag van hun facturen inhouden en storten, respectievelijk, op de daarvoor
bedoelde rekening ‘Retenue Sociale Inhoudingen’ (in geval van sociale schulden) of op de daarvoor
bedoelde rekening van de FOD Financiën (in geval van fiscale schulden).
b. Sociale schulden
Er is sprake van ‘sociale schulden’:
➢ Ten aanzien van de Rijksdienst voor Sociale Zekerheid (RSZ)
• De onderneming heeft niet alle vereiste DmfA-aangiften ingediend, tot en met die voor het
voorlaatste afgelopen kwartaal (30bis en 30ter);
en/of
• De onderneming is de RSZ een bedrag van meer dan 2.500 euro schuldig in de vorm van
bijdragen, opslagen, forfaitaire vergoedingen, verwijlintresten of gerechtskosten (30bis en 30ter);
en/of
• De werkgever die onder de bevoegdheid van het Paritair Comité van het Bouwbedrijf (PC 124)
valt en die in het overeenkomstig kwartaal van het voorgaande kalenderjaar geen bijdragen
verschuldigd was, heeft de voorschotten, voorzien in artikel 34bis, §1 en 2 van het koninklijk besluit
```

### rsz-withholding-contractors-clients-notice p-85f1c8ef13552b5c7be1d1cf (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
van 28 november 1969, niet correct betaald5 (30bis – bouw);
en/of
• De onderneming (al dan niet geïdentificeerd bij de RSZ als werkgever) is hoofdelijk aansprakelijk
gesteld in toepassing van §3 en 4 van artikel 30bis of §2 en 4 van artikel 30ter en heeft de
gevorderde bedragen niet betaald binnen de 30 dagen na het verzenden van een aangetekende
ingebrekestelling (30bis en 30ter).
➢ Ten aanzien van de Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels
(PDOK)
• De onderneming, vallend onder de bevoegdheid van het Paritair Comité van het bouwbedrijf (PC
124)
• voor dewelke niet alle gegevens met betrekking tot de brutovergoedingen van de werknemers tot
en met het voorlaatste vervallen kwartaal in het bezit zijn van het PDOK;
en/of
• die meer dan € 70,00 aan bijdragen verschuldigd is in het stelsel van weerverlet- en
getrouwheidszegels.
• Een buitenlandse onderneming die niet geïdentificeerd is als actieve werkgever in België, maar die
een buitenlands identificatienummer heeft en die onder het toepassingsgebied van PC 124 valt
wat betreft de betaling van een bijdrage voor weerverlet – en de getrouwheidszegels.
➢ Ten aanzien van het Fonds voor Bestaanszekerheid van de Bewaking (FBZB)
• De onderneming, vallend onder de bevoegdheid van het Paritair Comité voor de bewakings- en/of
```

### royal-decree-2024-07-17 p-766c0766bd9dd4bf0b59f471 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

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
Dossiernummer : 2024071709
Naar boven
Naar boven
```

### royal-decree-2024-07-17 p-2dd29c1cbcebe8f1d9358d0a (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Titel
2024203814
17 JULI 2024. - Koninklijk besluit tot wijziging van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen
Bron: Sociale Zekerheid
Publicatie: 26 juli 2024
Nummer: 2024203814
bladzijde: 88719
Dossiernummer: 2024-07-17/09
Inwerkingtreding : 1 juli 2024
Deze tekst wijzigt de volgende tekst:
1967121910
```

### royal-decree-2024-07-17 p-add1de60db2972367b73b541 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Inhoudstafel
```

### royal-decree-2024-07-17 p-f0991cc899676379ce52ffa8 (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 3. Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023.
```

### royal-decree-2024-07-17 p-125f455513a26d5cf6a4e462 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 4. De minister bevoegd voor Zelfstandigen en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### programme-act-2023-12-22 p-9456777709dcfcc56f039770 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 76. In artikel III.29, § 1, van hetzelfde wetboek worden de bepalingen 8° /1 en 8° /2 ingevoegd, luidende:
"8° /1 de naam en voornaam van de werkende vennoten;
8° /2 de naam en voornaam van de helpers;".
Afdeling 3. - Inwerkingtreding en overgangsbepalingen
```

### programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.
```

### programme-act-2023-12-22 p-5294aead765ac16d3fcd1313 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
HOOFDSTUK 2. - Mentaal welzijn op het werk voor zelfstandigen
Afdeling 1. - Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen
```

### rsvz-withholding p-c3fc03a5300664c21c6d5630 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Inhoudingsplicht in het sociaal statuut van de zelfstandigen
```

### rsvz-withholding p-1240245f018e3618a0ddb72c (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Inhoudingsplicht vanaf 30 oktober 2026
De inhoudingsplicht in het sociaal statuut van de zelfstandigen zal van toepassing zijn vanaf 30 oktober 2026.
De inhoudingsplicht is een verplichting voor de opdrachtgevers en aannemers die activiteiten (laten) uitvoeren in de bouw- en schoonmaaksectoren om - op het ogenblik van de betaling - 15% van het factuurbedrag (exclusief btw) van de aannemer of onderaannemer waarop ze een beroep doen, in te houden als blijkt dat die laatste sociale schulden heeft in het kader van het sociaal statuut van de zelfstandigen.
Opgelet! Er bestaat ook een inhoudingsplicht voor de RSZ en de FOD Financiën.
```

### rsvz-withholding p-9bddda8c5a96cc9e748a5eaf (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Wat is de inhoudingsplicht?
De inhoudingsplicht in het sociaal statuut van de zelfstandigen geldt voor alle opdrachtgevers, aannemers en onderaannemers die:
werken in onroerende staat (laten) uitvoeren zoals bedoeld in artikel 30bis, §1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (bouw- en schoonmaaksectoren) en;
waarvan de medecontractant sociale schulden heeft in het sociaal statuut van de zelfstandigen.
Opgelet! De inhoudingsplicht geldt niet voor particulieren die werken laten uitvoeren uitsluitend voor privédoeleinden.
```

### flemish-heritage-government-decree-2014 p-8a7a49bdc140e03c56767424 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De minister wijst onder de laureaten een of meerdere winnaars aan van de Onroerenderfgoedprijs. De minister bepaalt in het wedstrijdreglement het aantal winnaars.
De minister kent aan de winnaar, bovenop het bedrag vermeld in artikel 9.1.3, tweede lid, een bedrag toe van 12.500 euro.
```

### flemish-heritage-government-decree-2014 p-d77919e2dd92b0c4e63bd22f (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:
1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;
2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;
3° onderwijsgebouwen;
4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;
5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;
6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4.
In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers.
```

### flemish-heritage-government-decree-2014 p-e852d30840138a812c833e22 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan of de motivatie waarom een beheersplan niet nodig is;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval, vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of vereniging.
De minister kan de nadere regels voor de inhoud van het premiedossier bepalen.
```

### flemish-heritage-government-decree-2014 p-b5c78c37a7f6e849c665a572 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is.
Als het agentschap vaststelt dat de aanvraag niet alle vereiste elementen, vermeld in artikel 10.1.19, eerste lid, bevat, brengt het de aanvrager binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de subsidieaanvraag schriftelijk op de hoogte van de ontbrekende elementen.
Als de aanvrager het dossier niet aanvult binnen een termijn van veertien dagen, die ingaat op da dag na de kennisgeving van het verzoek tot aanvulling, wordt de subsidieaanvraag onontvankelijk verklaard. Het agentschap brengt de aanvrager schriftelijk op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1c8418d57d659b261990bdb2 (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
§ 1. Voor de verhoogde erfgoedpremie voor erkend of te ontwikkelen open erfgoed, vermeld in artikel 11.2.10, eerste lid, 6°, gelden de volgende bijkomende voorwaarden:
1° in het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, leidt de ontwikkeling ervan tot een erkenning binnen een termijn van zes jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dit goed werd ingediend;
2° de locatie blijft voldoen aan de erkenningsvoorwaarden voor open erfgoed, vermeld in artikel 8.4.1, gedurende een periode van twaalf jaar, die ingaat op de dag nadat een eerste verhoogde premieaanvraag voor dat goed is ingediend. In het geval van onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, gaat die termijn in vanaf het moment van de erkenning als open erfgoed;
3° gedurende de periode van twaalf jaar, vermeld in punt 2°, is de locatie minstens vijftig dagen en driehonderd uur per jaar opengesteld. In het geval van artikel 8.1.4, § 2, derde lid, gelden de afwijkende openstellingsvoorwaarden, vermeld in het goedgekeurde beheersplan;
```

### flemish-heritage-government-decree-2014 p-6edf155aba8b5f496e6a820b (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
§ 2. In geval van overmacht en na gemotiveerd verzoek kan het agentschap afwijkingen toestaan op de termijnen vermeld in paragraaf 1, 1° en 2°.
```

### flemish-heritage-government-decree-2014 p-f4a8fd9f820797d657e666aa (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
Overeenkomstig de door de Vlaamse Regering vastgelegde oproepenkalender en thema's lanceert de minister oproepen als vermeld in artikel 11.2.27. De oproep wordt minstens bekendgemaakt op de website van het agentschap.
De oproep bevat de volgende elementen:
1° het thema, de doelstelling en de doelgroep van de oproep;
2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;
3° de verdeelwijze van het totaalbudget onder de geselecteerde projecten;
4° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijnen voor het preselectie- en premiedossier;
b) de maximale uitvoeringstermijn van het project;
c) het minimumbedrag van de aanvaardbare kostenraming en, in voorkomend geval, het maximumbedrag van de aanvaardbare kostenraming;
d) de deelnemingsvoorwaarden, eventueel aangevuld met bijkomende voorwaarden;
e) de beoordelingscriteria, eventueel aangevuld met bijkomende criteria;
f) de dossiersamenstelling van het preselectiedossier, het premiedossier en de uitbetalingsaanvraag;
g) de selectieprocedure, de samenstelling en de nadere regels over de werking en organisatie van de jury.
```

### flemish-heritage-government-decree-2014 p-1215e3a1308454601fa32964 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De premienemer dient uiterlijk op de indieningsdatum bepaald in de oproep een preselectiedossier schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het preselectiedossier bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een conceptnota waaruit blijkt dat het aanvraagdossier voldoet aan de deelnemingsvoorwaarden en beoordelingscriteria in de oproep;
3° een globale kostenraming;
4° in voorkomend geval, de bijkomende documenten opgesomd in de dossiersamenstelling in de oproep.
Het agentschap gaat na of het preselectiedossier voldoet aan de deelnemingsvoorwaarden. Als niet is voldaan aan de deelnemingsvoorwaarden brengt het agentschap de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
De preselectiedossiers die voldoen aan de deelnemingsvoorwaarden worden conform artikel 11.2.27/4 voor advies voorgelegd aan een jury.
De minister beslist op basis van het juryadvies welke projecten geselecteerd zijn om een premiedossier overeenkomstig artikel 11.2.28 in te dienen. De beslissing vermeldt de eventuele aanbevelingen of opmerkingen per project. Het agentschap brengt, na mededeling door de minister aan de Vlaamse Regering, de aanvragers schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-529aad8212086a9a778037f1 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De erfgoedpremie kan worden aangevraagd volgens twee procedures:
1° de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;
2° de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie en waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-80513826d57eb928397caffd (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming. Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen.
De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw. De verlaging is van onbepaalde duur en geldt totdat de minister die opheft of wijzigt. Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging.
```

### flemish-heritage-government-decree-2014 p-ceb0692427a7f212f24e3c8b (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
...
```

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
5) muurbekledingen, textiel;
6) tuinen of parken met erfgoedwaarde en bomen;
7) meubilair, lambriseringen, tuin- en straatmeubilair;
8) heraldische wapens en symbolen;
9) glasramen;
10) smeedwerk;
11) archeologische ensembles of sites;
12) industrieel erfgoed met inbegrip van installaties, uitrustingsstukken en onderdelen;
13) cultuurgoederen;
b) beveiligingswerken tegen diefstal, brand en blikseminslag van beschermde monumenten en de cultuurgoederen die er integrerend deel van uitmaken;
11° /1 gezondheidsindex: het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, § 1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994;
11° /2 kerkenbeleidsplan: kerkenbeleidsplan vermeld in artikel 33/2 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten;
12° kostenraming: een lijst met posten van de beoogde maatregelen, werkzaamheden en diensten, met aanduiding van de benodigde hoeveelheden en hun vermoedelijke kostprijs, al dan niet gebaseerd op de goedgekeurde lijst met forfaitaire werkzaamheden;
12° /1 ...;
12° /2 ...;
13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;
14° meerwerken: de bijkomende werken of diensten die de vermoedelijke hoeveelheden die in de aanvaarde kostenraming worden vermeld, overschrijden;
14° /1 menselijke inhumatieresten: alle resten van personen die in de bodem of onder water worden aangetroffen, waarbij op de stoffelijke resten geen inwerking van vuur is opgetreden tussen het tijdstip van overlijden en de opname in de bodem of in het water;
15° minister: de Vlaamse minister, bevoegd voor het onroerend erfgoed;
16° ...;
```

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
16° /1 natuurdomein: een terrein als vermeld in artikel 2, punt 55°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
16° /2 onderhoudslogboek: een overzicht van de maatregelen die zijn genomen om onroerend erfgoed of erfgoedlandschappen in goede staat te behouden, te verbeteren of te ontwikkelen. Het onderhoudslogboek toont aan dat het consequent wordt beheerd, fysisch gezond blijft of gunstig evolueert. Het onderhoudslogboek:
a) bevat regelmatige toestandsrapporten;
b) interageert, in voorkomend geval, met de beheersdoelstellingen geformuleerd in een goedgekeurd beheersplan, en de richtlijnen, eenmalige en terugkerende maatregelen en werkzaamheden die met het oog daarop zijn voorzien;
c) is, als er geen goedgekeurd beheersplan voorhanden is, het referentiedocument en bevat altijd een toestandsrapport dat is opgemaakt aan het begin van de periode waarover wordt gerapporteerd, en een actueel toestandsrapport;
d) omvat, in het geval van open erfgoed, indicatoren die specifiek inspelen op de erkenningsvoorwaarden voor open erfgoed;
17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;
18° onroerenderfgoedactoren: de betrokkenen en belanghebbenden bij de zorg voor het onroerend erfgoed op het grondgebied van de gemeente;
19° ontwerper: de natuurlijke persoon of rechtspersoon die het ontwerp maakt van de werkzaamheden of diensten aan of in beschermde goederen of in erfgoedlandschappen, en ze begeleidt en controleert of het beheersplan opmaakt;
20° open erfgoed: een beschermd goed of een erfgoedlandschap, dat geheel of gedeeltelijk opengesteld wordt en als zodanig is erkend door het agentschap;
21° post: een gedetailleerde omschrijving per onderdeel van de te leveren goederen, diensten en te verrichten werkzaamheden;
22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;
22° /1 premie voor buitensporige opgravingskosten: een premie ter financiering van de buitensporige directe kosten van de verplichte en al uitgevoerde archeologische opgraving, zoals opgenomen in de archeologienota of de nota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
23° premie voor archeologisch vooronderzoek met ingreep in de bodem: een premie ter financiering van verplicht uitgevoerd archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem zoals opgenomen in de toelating of in de archeologienota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;
24° /1 terrein beheerd ten behoeve van het natuurbehoud: een terrein dat beheerd wordt conform de bepalingen van hoofdstuk IIIbis van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
25° toekenning: de officiële kennisgeving aan de premienemer van het ministerieel besluit waarbij het bedrag van de erfgoedpremie via oproep wordt vastgesteld;
25° /1 toestandsrapport: een rapport over de fysische staat van onroerend erfgoed of erfgoedlandschappen waaruit de vereiste beheersmaatregelen kunnen worden afgelezen. Een toestandsrapport kan evaluaties en beheersaanbevelingen bevatten. Het rapport wordt gestaafd met duidelijk beeldmateriaal;
26° uitvoerder: de natuurlijke persoon of rechtspersoon, die het beheer van of de werkzaamheden aan onroerend erfgoed en erfgoedlandschappen uitvoert;
27° voorafgaand onderzoek: elke vorm van voorbereidend onderzoek dat noodzakelijk is voor het kwaliteitsvolle beheer of de herwaardering van een beschermd goed of een erfgoedlandschap en waarvan verondersteld mag worden dat het buiten de gebruikelijke opdracht van een eventuele ontwerper valt, met inbegrip van de werkzaamheden die nodig zijn om dat onderzoek uit te voeren;
```

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (cited by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

### flemish-heritage-government-decree-2014 p-5e6a61260ee2c3beed4d76ce (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
De minister stelt de modellen van het herkenningsteken voor beschermde archeologische sites, beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde stads- en dorpsgezichten vast.
De minister bepaalt de modaliteiten voor het verplicht aanbrengen van het herkenningsteken.
```

### flemish-heritage-government-decree-2014 p-86a085268bce9be2faa47954 (context by lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71)

```text
§ 3. Als de locatie niet erkend wordt als open erfgoed binnen de termijn, vermeld in paragraaf 1, 1°, wordt het verschil tussen verhoogde en gewone premie, inclusief de al toegekende premies, verrekend bij de eindafrekening en betaalt de premienemer eventueel te veel toegekende bedragen, vermeerderd met de wettelijke intresten, terug. De wettelijke intresten beginnen te lopen vanaf de dag na het verstrijken van de termijn, vermeld in paragraaf 1, 1°.
Als de locatie minder dan twaalf jaar voldoet aan de erkenningsvoorwaarden voor open erfgoed, vermeld in paragraaf 1, 2°, wordt het verschil tussen de verhoogde en de gewone premie, verminderd met 8% voor elk jaar dat volledig verstreken is, inclusief de al toegekende premies, verrekend bij de eindafrekening. De premienemer betaalt eventueel te veel toegekende bedragen, vermeerderd met de wettelijke intresten, terug. De wettelijke intresten beginnen te lopen vanaf het moment dat de locatie niet meer voldoet aan de erkenningsvoorwaarden.
```

### wellbeing-at-work-code-2017 p-e8b754d48c2aa852b8571177 (context by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-3. BIJLAGE I.6-3
Lijst van letsels bedoeld in artikel I.6-2, 2�, b)
(de letsels zijn gedefinieerd en gecodeerd overeenkomstig het Europees registratiesysteem voor oorzaken en omstandigheden van arbeidsongevallen in Europa en aangevuld met Belgische codes, aangeduid met * na de code - zie ook tabel E van de bijlage II.1-4)
- vleeswonden met verlies van weefsel die aanleiding geven tot een meerdaagse arbeidsongeschiktheid (code 013*);
- botbreuken (codes 020 tot 029);
- traumatische amputaties (verlies van ledematen - code 040);
- afzettingen (code 041*);
- schuddingen en inwendige letsels die in afwezigheid van behandeling levensbedreigend kunnen zijn (code 053*);
- schadelijke effecten van elektriciteit die aanleiding geven tot meerdaagse arbeidsongeschiktheid (code 054*);
- brandwonden die aanleiding geven tot meerdaagse arbeidsongeschiktheid of chemische of inwendige verbrandingen of bevriezingen (codes 060 tot 069);
- acute vergiftigingen (codes 071 en 079);
- verstikkingen en verdrinkingen (codes 081 tot 089);
- effecten van straling (niet thermische) die aanleiding geven tot meerdaagse arbeidsongeschiktheid (code 102).
```

### wellbeing-at-work-code-2017 p-590d811bb7f959bea4015f85 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-4. BIJLAGE I.6-4
[1 Lastenboek houdende methodiek tot invullen van het verslag bedoeld in artikel I.6-10, eerste lid]1
Voor het invullen van het [1 ...]1 verslag wordt rekening gehouden met de volgende elementen en verwijzingen :
Rubriek I
In deze rubriek worden de identificatiegegevens van de deskundige vermeld.
Punt (d) Dossiernummer TWW : hiermee wordt bedoeld het nummer waaronder de externe deskundige bij de algemene directie TWW geregistreerd is.
Rubriek II
Adres : straat, nummer, postcode en gemeente - of de exacte en ��nduidige plaatsbepaling bij middel van geografische co�rdinaten met vermelding van alle plan en/of kaartgegevens.
Rubriek III
De gegevens in deze rubriek zijn NIET bestemd voor de verzekeringsonderneming(en) of de instelling die instaat voor de betaling van (een deel van) het honorarium, bedoeld in artikel 94quater, 3�, c) van de wet.
In het verslag mogen de overige rubrieken geen gegevens bevatten die de identificatie van de slachtoffers mogelijk maken.
Punt c) : indien geen rijksregisternummer, dan een ander identificatienummer met vermelding van het type.
Rubriek IV
Deze gegevens worden ingevuld in de situaties bedoeld bij artikel 94ter, �� 1 en 2 van de wet.
Deze rubriek moet opgesplitst worden in evenveel delen als er werkgevers met slachtoffers zijn.
Punt j) : indien ervaring of statuut relevant zijn voor het ongeval en de te nemen preventiemaatregelen, dan moet de deskundige dit in zijn verslag vermelden.
Rubriek V
Deze gegevens zijn bedoeld voor de situatie bedoeld in artikel 94ter, � 2, van de wet en betreffen de andere betrokken personen dan de werkgever van het/de slachtoffer(s).
Punt (e) : bevat desgevallend gegevens betreffende de preventieadviseur(s) en de externe preventiedienst(en).
Rubriek VI
```

### wellbeing-at-work-code-2017 p-d4c4dcb1394b6e86249d2113 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
De gegevens in deze rubriek betreffen de identificatie van de arbeidsongevallenverzekeraar(s) aan wie het verslag moet meegedeeld worden conform artikel 94quater, 3�, c) van de wet en die conform artikel 94quinquies van de wet moeten instaan voor de betaling van het honorarium (of de deelhonoraria) van de deskundige.
Rubriek VII
In deze rubriek worden de gegevens vermeld met betrekking tot de ter plaatse afgelegde bezoeken (aantal, data, uur, aard van het bezoek : interview, onderzoek ter plaatse ...).
Rubriek VIII
In deze rubriek wordt vermeld met wie de deskundige in het kader van zijn onderzoek contact heeft opgenomen (met vermelding van naam, functie, ...).
Punt c) betreft inzonderheid de EDPB en de leidinggevende van het slachtoffer.
Rubriek IX
Deze rubriek bevat gedetailleerde gegevens betreffende het ongeval.
Gedetailleerde beschrijving van de plaats van het EAO, liefst met bijhorend fotomateriaal (��nduidig te nummeren en als bijlage toe te voegen). Hierbij hoort ook een overzichtsplan of schets van de ongevalplaats, waarvan de gedetailleerdheid moet toelaten de omstandigheden van het EAO juist in te schatten.
De deskundige onderzoekt de volledige werkpost van het slachtoffer van het EAO rekening houdend met de welzijnsreglementering.
Punt c) : de deskundige verifieert of er voorafgaand aan het ernstig arbeidsongeval zich soortgelijke - al dan niet ernstige - arbeidsongevallen en/of incidenten hebben voorgedaan. Zo ja, maakt hij in het verslag melding van deze gebeurtenissen en de gevolgen hiervan voor de onderneming waar het ongeval gebeurd is.
Punt d) : de deskundige maakt een betrouwbare schatting (en legt uit hoe hij het gedaan heeft) van de ernstgraad van het onderzocht ernstig arbeidsongeval, m.a.w. hij dient aan te geven hoeveel werknemers per jaar dergelijk ernstig arbeidsongeval zouden hebben, mochten er bij die werkgever 100.000 werknemers onder dezelfde welzijnsomstandigheden werken.
De deskundige formuleert duidelijke richtlijnen voor het voeren van een uitgebreid onderzoek in de ganse organisatie(s) van het/de slachtoffer(s); de deskundige somt afzonderlijk de oorzakelijke factoren op dewelke vermoedelijk elders in de betrokken organisatie(s) aanwezig zijn teneinde ze te doen opsporen door de IDPB's van die organisatie(s).
Rubriek X
Deze rubriek bevat de primaire, secundaire, tertiaire en eventueel verdere oorzaken van het ongeval.
a) Primaire oorzaken :
1. ontbrekend of niet correct gebruikt collectief beschermingsmiddel;
2. ontbrekend of niet correct gebruikt persoonlijk beschermingsmiddel;
3. ontbrekende of kortgesloten beveiliging van een machine;
4. andere.
```

### wellbeing-at-work-code-2017 p-5de9fe4d88a0d065c5d71d32 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
b) secundaire oorzaken :
1. niet uitgevoerde risico-evaluatie(s);
2. ontbrekende instructie(s);
3. gebrekkig toezicht op de naleving van de instructies of het niet of niet voldoende gevolg geven aan het advies van de IDPB, de EDPB of de EDTC;
4. niet correct functionerende IDPB.
c) tertiaire oorzaken :
1. ontwerp- of fabricagefout aan een van buitenaf betrokken arbeidsmiddel;
2. niet correct advies geformuleerd door een EDPB;
3. niet correct advies geformuleerd door een EDTC.
De deskundige dient zich bij de analyse louter aan de feiten te houden en mag zijn analyse niet gebruiken om schuldigen aan te wijzen.
Rubriek XI
De deskundige wendt de gepaste analysetechnieken aan, met dien verstande dat :
- het om een gestructureerde verwerkingsmethode van de verzamelde gegevens dient te gaan;
- hij motiveert waarom de gebruikte analysetechniek de gepaste is.
Rubriek XII
De deskundige dient bij het formuleren van zijn aanbevelingen deze op te splitsen in twee groepen : materi�le en organisatorische maatregelen.
Bij de formulering van de materi�le en organisatorische aanbevelingen dient de deskundige dit te doen in de volgorde van de hi�rarchie zoals vastgelegd in artikel I.2-7 en conform de algemene preventiebeginselen, zoals die zijn vastgesteld in de wet.
Voor wat de materi�le maatregelen betreft, dient de deskundige een kostenraming voor de werkgever(s) toe te voegen. Voor deze kostenraming volstaat een orde van grootte.
Rubriek XIII
De deskundige maakt in deze rubriek melding van alle bestemmelingen van zijn verslag.
```

### wellbeing-at-work-code-2017 p-0792e1ebd0bf8b133f3d053e (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Rubriek XIV
De deskundige eindigt zijn verslag met de clausule : "Wat dit arbeidsongevallenonderzoek betreft, verklaar ik het persoonlijk te hebben uitgevoerd, het geheim ervan niet te schenden en niet het voorwerp van enig belangenconflict uit te maken", gevolgd door een plaats- en tijdsbepaling en zijn handtekening.
De woorden "het geheim ervan niet te schenden" houden in dat het de deskundige verboden is het verslag of delen ervan mee te delen aan derden, andere dan deze bedoeld in artikel 94quater, 3�, van de wet.
Lijst van de gebruikte afkortingen :
CPB : comit� preventie en bescherming op het werk
EAO : ernstig arbeidsongeval
EDPB : externe dienst preventie en bescherming op het werk
EDTC : externe dienst voor technische controle op de werkplaats
GPP : globaal preventieplan
IDPB : interne dienst preventie en bescherming op het werk
JAP : jaarlijks actieplan
KBO : kruispuntenbank ondernemingen
Tf : telefoon
TWW : Toezicht Welzijn op het Werk.
----------
(1)<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-095414f025812e544cda3f0c (context by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-5.
<Opgeheven bij KB 2024-05-12/20, art. 132, 029; Inwerkingtreding : 20-06-2024>
```


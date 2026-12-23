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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 41b036391bc3f7a8a49758dd195d96ed4252553e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at 41b036391bc3f7a8a49758dd195d96ed4252553e"
 }
]
```

## lk-1b03d918-10ed-4611-b81c-40d385874420

- inputSha256: `737e464e440bb7bac8bde12267bdf8d9b48add9d9a1246c9534db9accd11b91e`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (cited), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (context), flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-79cff4229780f473ec515fbb (context), flemish-vlarel-2010/p-5e66257c3c50671a5a39ea76 (cited), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1b03d918-10ed-4611-b81c-40d385874420","kind":"reference","title":"VLAREL art. 55, § 1/1: the recognition of a laboratory under art. 6, 5°, a), for a subdomain of a package lapses when the minister no longer sets that subdomain","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-a2f55c5bc4aae5cbaf3e09c5","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5e66257c3c50671a5a39ea76","versionStart":"2027-01-01","quote":"De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister."}],"actor":{"text":"A laboratory recognised under VLAREL art. 6, 5°, a).","evidenceIds":["e1"]},"action":{"text":"Loses the recognition for a subdomain of a package by operation of law.","evidenceIds":["e1"]},"conditions":[{"text":"The subdomain is no longer set by the minister.","evidenceIds":["e1"]}],"timing":[{"text":"The quoted version is dated from 1 January 2025 to 31 December 2026. The version from 1 January 2027 has the same sentence.","evidenceIds":["e2","e3"]}],"limitations":["Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","The ministerial decisions that set the subdomains were not read.","The record does not show that any laboratory is recognised.","Split on 23 December 2026 from lk-7d67a560-96d0-4bf9-847d-2d2765587650; this record states only the lapse for a subdomain of a laboratory (§ 1/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7d67a560-96d0-4bf9-847d-2d2765587650","evidenceIds":["e1"],"note":"Atomic successor: the lapse for a subdomain of a laboratory (§ 1/1)."}]}
```

## lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a

- inputSha256: `9757ac9b33bec6f07818548b682f81a8dc94318d45104832737eab0da69ab35e`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (context), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (cited), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (context), flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (context), flemish-vlarel-2010/p-ee65ef8e6b5eb45aab9672b2 (cited), flemish-vlarel-2010/p-c59e8ec2abe1a2f8560d0dcb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a","kind":"obligation","title":"VLAREL art. 55, § 4: the competent division informs the person of the suspension or lapse of the recognition","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-90bb5697c77a526a3d608f02","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-ee65ef8e6b5eb45aab9672b2","versionStart":"2027-01-01","quote":"De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning."}],"actor":{"text":"The competent division.","evidenceIds":["e1"]},"action":{"text":"Informs the person of the suspension or the lapse by operation of law of the recognition.","evidenceIds":["e1"]},"timing":[{"text":"The quoted version is dated from 1 January 2025 to 31 December 2026. The version from 1 January 2027 has the same sentence.","evidenceIds":["e2","e3"]}],"limitations":["The paragraph states no period or form for the information, and does not make the lapse depend on it.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","Split on 23 December 2026 from lk-7d67a560-96d0-4bf9-847d-2d2765587650; this record states only the duty of the competent division to inform (§ 4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7d67a560-96d0-4bf9-847d-2d2765587650","evidenceIds":["e1"],"note":"Atomic successor: the duty of the competent division to inform (§ 4)."}]}
```

## lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65

- inputSha256: `dcf9461b26807093c53ef9fe4004b256be3f87e003202915756143981c1e0468`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-5e66257c3c50671a5a39ea76 (context), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (cited), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65","kind":"deadline","title":"VLAREL art. 55, § 2/1: recognition of certain experts and environmental coordinators lapses after two consecutive calendar years without the total continuing training (version until 31 December 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-40af349db8ce4902ccd16f5e","versionStart":"2027-01-01","quote":"§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."}],"actor":{"text":"An expert recognised under art. 6, 1°, c), d), e) or g), or an environmental coordinator recognised under art. 6, 3°, a).","evidenceIds":["e1"]},"action":{"text":"Loses the recognition if he has not followed the total number of hours of continuing training during two consecutive calendar years.","evidenceIds":["e1"]},"conditions":[{"text":"Before the recognition can be granted again, the person must follow the remaining hours of continuing training.","evidenceIds":["e2"]},{"text":"For environmental coordinators recognised on an application filed before 1 January 2016 or before 1 January 2000, certain special recognition conditions of art. 18 do not apply when they seek a new recognition. Chapters 9 and 13 remain applicable.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The recognition does not lapse if the competent division decides, on evidence that the person submits, that force majeure prevented the person from following the training or taking the test. The division then sets a new period.","evidenceIds":["e5","e6"]}],"timing":[{"text":"This wording applies from 1 January 2025 to 31 December 2026.","evidenceIds":["e7"]},{"text":"In the version from 1 January 2027, § 2/1 no longer names the environmental coordinator.","evidenceIds":["e8"]}],"quantities":[{"text":"Two consecutive calendar years.","evidenceIds":["e1"]}],"limitations":["The lapse for technicians, refrigeration technicians, airco-energy experts and flood-certificate experts follows other paragraphs and is not covered.","§ 3/0 is a separate exception for the case that none of the recognised persons can follow the training. It names other categories and is not covered.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","The record does not show that any expert is recognised.","Split on 23 December 2026 from lk-7d67a560-96d0-4bf9-847d-2d2765587650; this record states only the lapse after two years without the full continuing training (§ 2/1 with § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7d67a560-96d0-4bf9-847d-2d2765587650","evidenceIds":["e1"],"note":"Atomic successor: the lapse after two years without the full continuing training (§ 2/1 with § 3)."}]}
```

## lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f

- inputSha256: `4bac51847d74a12cfcc07453fdfa75209a58d50cf33c29dd00fa0c1c6638fb24`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-4353836d43fedffa3eba085d (context), social-penal-code-2010/p-f09fd321a6eb0d18622cb78b (cited), social-penal-code-2010/p-ca5c3a6c23dd9864bf223f67 (cited), social-penal-code-2010/p-cdd63c81e2a442560113aab4 (cited), social-penal-code-2010/p-11a2dc6dbc9b1fd65e6ddeee (cited), social-penal-code-2010/p-625f20fd330ce7c43e7d963f (cited), social-penal-code-2010/p-713da5a7a92f16fee0278c0a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f","kind":"exception","title":"Social Penal Code, art. 100/16: the right to rectification can be postponed, limited or excluded during social inspections","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-f09fd321a6eb0d18622cb78b","quote":"om de doelstellingen van algemeen belang van de sociale\nzekerheid te waarborgen, kan het recht op rectificatie worden uitgesteld, beperkt of uitgesloten"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-f09fd321a6eb0d18622cb78b","quote":"De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de\nopvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de\nprocedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-cdd63c81e2a442560113aab4","quote":"gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle\nof een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door de\nvoormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-cdd63c81e2a442560113aab4","quote":"Deze afwijking geldt voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het onderzoek,\nde voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van personen dreigt te\nschenden."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"§ 3. Bij ontvangst van een verzoek tot rectificatie bevestigt de functionaris voor de gegevensbescherming van\nde verwerkingsverantwoordelijke de ontvangst hiervan."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of\njuridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de\nGegevensbeschermingsautoriteit."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over\nde mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te\nstellen."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,\neerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-625f20fd330ce7c43e7d963f","quote":"Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene\npas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in\nvoorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-625f20fd330ce7c43e7d963f","quote":"Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de\nrechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste."},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-625f20fd330ce7c43e7d963f","quote":"Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de\nbevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de\nbetrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het\nonderzoek.]1"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-cdd63c81e2a442560113aab4","quote":"De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die losstaan van het doel van het\nonderzoek dat of van de controle die de weigering of beperking van rectificatie rechtvaardigt."},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"kan achterwege worden gelaten wanneer de verstrekking daarvan één\nvan de doelstellingen genoemd in § 1, tweede lid, zou ondermijnen."},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere\nweigering of beperking van zijn recht op rectificatie alsook van de redenen voor deze weigering of beperking."},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"kan die termijn indien nodig met nog eens twee maanden worden\nverlengd. De verwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek\nin kennis van deze verlenging en van de redenen voor het uitstel."},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-cdd63c81e2a442560113aab4","quote":"De duur van de voorbereidende werkzaamheden, bedoeld in paragraaf 2, tweede lid, gedurende dewelke artikel\n16 van de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één\njaar vanaf de ontvangst van het verzoek dat is ingediend met toepassing van dit artikel 16."},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-625f20fd330ce7c43e7d963f","quote":"(1)<Ingevoegd bij W 2018-09-05/01, art. 65, 030; Inwerkingtreding : 10-09-2018>"},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-625f20fd330ce7c43e7d963f","quote":"(2)<W 2023-05-13/17, art. 35, 060; Inwerkingtreding : 22-06-2023>"},{"id":"e19","sourceId":"social-penal-code-2010","passageId":"p-ca5c3a6c23dd9864bf223f67","quote":"met een maximale bewaartermijn die [2 vijf jaar]2\nna de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen\ndie voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag\noverschrijden."}],"actor":{"text":"The social inspection services and the other services listed in § 1, as controllers of the personal data.","evidenceIds":["e1"]},"action":{"text":"May postpone, limit or exclude the right to rectification of art. 16 of the General Data Protection Regulation, to safeguard the general-interest objectives of social security.","evidenceIds":["e1"]},"conditions":[{"text":"The processing serves the preparation, organisation, management and follow-up of investigations by these services, including procedures for an administrative fine or sanction.","evidenceIds":["e2"]},{"text":"The derogation applies while the person is under control or investigation or related preparatory work, and while the listed services handle the documents to bring proceedings.","evidenceIds":["e3"]},{"text":"It applies only insofar as using the right would harm the control, the investigation or the preparatory work, or threatens to breach the secrecy of the criminal investigation or the safety of persons.","evidenceIds":["e4"]},{"text":"The data protection officer of the controller confirms receipt of the request, gives the factual or legal reasons, keeps them available for the Data Protection Authority, and informs the person of the possibility of a complaint to that Authority and an appeal to a court.","evidenceIds":["e5","e6","e7"]},{"text":"The exception is lifted at once after the control or investigation is closed, except in the two cases of transfer below.","evidenceIds":["e8"]},{"text":"If the file goes to the judicial authorities, the rights are restored only after their authorisation or after the judicial phase has ended and, where applicable, after the service for administrative fines has decided. Information gathered on the instructions of the judicial authorities may be disclosed only with their express authorisation.","evidenceIds":["e9","e10"]},{"text":"If the file goes to the administration or institution that decides on the findings, the rights are restored only after that decision.","evidenceIds":["e11"]}],"exceptions":[{"text":"The derogation does not cover data unrelated to the subject of the investigation or control that justifies it.","evidenceIds":["e12"]},{"text":"The information about a refusal or limitation may be omitted if giving it would undermine one of the objectives named in § 1, second paragraph.","evidenceIds":["e13"]}],"timing":[{"text":"The data protection officer informs the person in writing of a refusal or limitation and its reasons, without delay and at the latest one month after receipt of the request. That period can be extended by two months where needed; the controller informs the person of the extension and its reasons within one month after receipt.","evidenceIds":["e14","e15"]},{"text":"The preparatory work during which the right is not applied may last at most one year from receipt of the request. This limit is stated for the preparatory work only.","evidenceIds":["e16"]},{"text":"Inserted from 10 September 2018 and amended from 22 June 2023 according to the publisher.","evidenceIds":["e17","e18"]}],"quantities":[{"text":"Data resulting from the derogation are kept no longer than necessary and at most five years after the final end of the proceedings and appeals. Exceptions apply to archiving, research and statistics.","evidenceIds":["e19"]}],"limitations":["Art. 23 of the General Data Protection Regulation sets its own requirements for such restrictions, including necessity and proportionality. They were not examined for this record, and whether a restriction is justified in a given case is UNKNOWN.","These rules apply to the inspection services as controllers. They do not allow an employer to refuse a request of a worker.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","Split on 23 December 2026 from lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b; this record states only the right to rectification (art. 100/16).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b","evidenceIds":["e1"],"note":"Atomic successor: the right to rectification (art. 100/16)."}]}
```

## lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141

- inputSha256: `345b34ea6375271b25dfe5f92059d34c5f87cfb98b56c9185b1372ffcf8a2bbf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8be5beafe9774b5a31875a07 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (context), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (cited), flemish-vlarel-2010/p-adf5222c998169ea3903e6c8 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (context), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (cited), flemish-vlarel-2010/p-14aee1e494f1d917ca142080 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (context), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (cited), flemish-vlarel-2010/p-ae87c213ab2f86a7df251f40 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141","kind":"amendment","title":"VLAREL art. 6, 5°, b), from 11 December 2026: the recognition category for laboratories in the discipline of air refers to title V, chapter 6, and title IX of the decree of 5 April 1995 instead of the Act of 28 December 1964 on air pollution","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-1e784e4c92e42ce37f2befa9","versionStart":"2026-12-11","quote":"In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-1e784e4c92e42ce37f2befa9","versionStart":"2026-12-11","quote":"wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-6c68374504d9888f251e54f2","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-418a79f396dce43d026840f9","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-8cf2fac7aba6445c6e654217","versionStart":"2027-01-01","quote":"b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan"}],"actor":{"text":"The Flemish Government, amending VLAREL.","evidenceIds":["e1"]},"action":{"text":"Replaces in art. 6, 5°, b), the reference to the Act of 28 December 1964 on combating air pollution by a reference to title V, chapter 6, and title IX of the decree of 5 April 1995 on environmental policy.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Point 5°, b), concerns laboratories in the discipline of air that take samples and carry out measurements, tests and analyses for one or more of the packages of annex 3, 2°.","evidenceIds":["e3"]}],"timing":[{"text":"From 11 December 2026. The wording before that date referred to the Act of 1964; the versions of art. 6 from 11 December 2026 and from 1 January 2027 carry the new reference.","evidenceIds":["e4","e5","e3","e6"]}],"limitations":["The comparison of the archived versions of point 5°, b), shows only the changed reference. What the new legal basis means in substance for the scope of the recognition is UNKNOWN; titles V and IX of the decree of 5 April 1995 were not compared with the Act of 1964 for this record.","Whether an existing recognition must be renewed or adapted was not examined.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","The record does not show that any laboratory is recognised.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5

- inputSha256: `6bade18bb24c8f43b2b88f80b5dea0b34598d8706415cc29821b30d2ed968aff`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-625f20fd330ce7c43e7d963f (context), social-penal-code-2010/p-713da5a7a92f16fee0278c0a (cited), social-penal-code-2010/p-9a97a2a57c6689745849a4f9 (cited), social-penal-code-2010/p-28a869820e5092b1495bd5f1 (cited), social-penal-code-2010/p-699213a143fc8b48af97ad9a (cited), social-penal-code-2010/p-2c9274340d5d4490480358f1 (cited), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5","kind":"exception","title":"Social Penal Code, art. 100/17: the right to restriction of processing can be postponed, limited or excluded during social inspections","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-713da5a7a92f16fee0278c0a","quote":"om de doelstellingen van algemeen belang van de sociale\nzekerheid te waarborgen, kan het recht op beperking van de verwerking worden uitgesteld, beperkt of\nuitgesloten, voor wat betreft"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-713da5a7a92f16fee0278c0a","quote":"De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de\nopvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de\nprocedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-28a869820e5092b1495bd5f1","quote":"gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle\nof een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door de\nvoormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-28a869820e5092b1495bd5f1","quote":"Deze afwijking geldt voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het onderzoek of\nde voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van personen dreigt te\nschenden."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-699213a143fc8b48af97ad9a","quote":"§ 3. Bij ontvangst van een verzoek tot beperking van de verwerking bevestigt de functionaris voor de\ngegevensbescherming van de verwerkingsverantwoordelijke de ontvangst hiervan."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-699213a143fc8b48af97ad9a","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of\njuridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de\nGegevensbeschermingsautoriteit."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-699213a143fc8b48af97ad9a","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over\nde mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te\nstellen."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-2c9274340d5d4490480358f1","quote":"uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-2c9274340d5d4490480358f1","quote":"Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene\npas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in\nvoorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-2c9274340d5d4490480358f1","quote":"Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de\nrechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste."},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-2c9274340d5d4490480358f1","quote":"Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de\nbevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten pas hersteld\nnadat de bevoegde administratie of instelling heeft beslist over het resultaat van het onderzoek.]1"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-28a869820e5092b1495bd5f1","quote":"De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp\nvan het onderzoek dat of van de controle die de weigering van de beperking van de verwerking rechtvaardigt."},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-699213a143fc8b48af97ad9a","quote":"kan achterwege worden gelaten wanneer de verstrekking daarvan één van de doelstellingen genoemd\nin § 1, tweede lid, zou ondermijnen."},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-699213a143fc8b48af97ad9a","quote":"schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere\nweigering of beperking van zijn recht op beperking van de verwerking van de hem betreffende\npersoonsgegevens alsook van de redenen voor deze weigering of beperking."},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-699213a143fc8b48af97ad9a","quote":"kan die termijn indien nodig met nog eens twee maanden worden verlengd. De\nverwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek in kennis van\ndeze verlenging en van de redenen voor het uitstel."},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-28a869820e5092b1495bd5f1","quote":"De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke artikel 18 van\nde algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één jaar\nvanaf de ontvangst van het verzoek dat is ingediend in toepassing van dit artikel 18."},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-2c9274340d5d4490480358f1","quote":"(1)<Ingevoegd bij W 2018-09-05/01, art. 67, 030; Inwerkingtreding : 10-09-2018>"},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-2c9274340d5d4490480358f1","quote":"(2)<W 2023-05-13/17, art. 36, 060; Inwerkingtreding : 22-06-2023>"},{"id":"e19","sourceId":"social-penal-code-2010","passageId":"p-9a97a2a57c6689745849a4f9","quote":"met een maximale bewaartermijn die [2 vijf jaar]2 na de\ndefinitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen die\nvoortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag overschrijden."}],"actor":{"text":"The social inspection services and the other services listed in § 1, as controllers of the personal data.","evidenceIds":["e1"]},"action":{"text":"May postpone, limit or exclude the right to restriction of processing of art. 18 of the General Data Protection Regulation, to safeguard the general-interest objectives of social security.","evidenceIds":["e1"]},"conditions":[{"text":"The processing serves the preparation, organisation, management and follow-up of investigations by these services, including procedures for an administrative fine or sanction.","evidenceIds":["e2"]},{"text":"The derogation applies while the person is under control or investigation or related preparatory work, and while the listed services handle the documents to bring proceedings.","evidenceIds":["e3"]},{"text":"It applies only insofar as using the right would harm the control, the investigation or the preparatory work, or threatens to breach the secrecy of the criminal investigation or the safety of persons.","evidenceIds":["e4"]},{"text":"The data protection officer of the controller confirms receipt of the request, gives the factual or legal reasons, keeps them available for the Data Protection Authority, and informs the person of the possibility of a complaint to that Authority and an appeal to a court.","evidenceIds":["e5","e6","e7"]},{"text":"The exception is lifted at once after the control or investigation is closed, except in the two cases of transfer below.","evidenceIds":["e8"]},{"text":"If the file goes to the judicial authorities, the rights are restored only after their authorisation or after the judicial phase has ended and, where applicable, after the service for administrative fines has decided. Information gathered on the instructions of the judicial authorities may be disclosed only with their express authorisation.","evidenceIds":["e9","e10"]},{"text":"If the file goes to the administration or institution that decides on the findings, the rights are restored only after that decision.","evidenceIds":["e11"]}],"exceptions":[{"text":"The derogation does not cover data unrelated to the subject of the investigation or control that justifies it.","evidenceIds":["e12"]},{"text":"The information about a refusal or limitation may be omitted if giving it would undermine one of the objectives named in § 1, second paragraph.","evidenceIds":["e13"]}],"timing":[{"text":"The data protection officer informs the person in writing of a refusal or limitation and its reasons, without delay and at the latest one month after receipt of the request. That period can be extended by two months where needed; the controller informs the person of the extension and its reasons within one month after receipt.","evidenceIds":["e14","e15"]},{"text":"The preparatory work during which the right is not applied may last at most one year from receipt of the request. This limit is stated for the preparatory work only.","evidenceIds":["e16"]},{"text":"Inserted from 10 September 2018 and amended from 22 June 2023 according to the publisher.","evidenceIds":["e17","e18"]}],"quantities":[{"text":"Data resulting from the derogation are kept no longer than necessary and at most five years after the final end of the proceedings and appeals. Exceptions apply to archiving, research and statistics.","evidenceIds":["e19"]}],"limitations":["Art. 23 of the General Data Protection Regulation sets its own requirements for such restrictions, including necessity and proportionality. They were not examined for this record, and whether a restriction is justified in a given case is UNKNOWN.","These rules apply to the inspection services as controllers. They do not allow an employer to refuse a request of a worker.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","Split on 23 December 2026 from lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b; this record states only the right to restriction of processing (art. 100/17).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b","evidenceIds":["e1"],"note":"Atomic successor: the right to restriction of processing (art. 100/17)."}]}
```

## lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999

- inputSha256: `0a5d2625b43bd2e2bb43b6ea8619996a308d630627178f16269c55e0948da4a8`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-833bfbf2ee87a691ff9d4faf (context), social-penal-code-2010/p-fb94f78a464022bd32754c20 (cited), social-penal-code-2010/p-f467f07497c2f726acfccbc4 (cited), social-penal-code-2010/p-2d7870e25fbe4b2dd60df952 (cited), social-penal-code-2010/p-a2ba7eb2253918492b933d0c (cited), social-penal-code-2010/p-4353836d43fedffa3eba085d (cited), social-penal-code-2010/p-f09fd321a6eb0d18622cb78b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999","kind":"exception","title":"Social Penal Code, art. 100/15: the right of access can be wholly or partly postponed and limited during social inspections","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-fb94f78a464022bd32754c20","quote":"om de doelstellingen van algemeen belang van de sociale\nzekerheid te waarborgen, kan het recht op inzage van de hem betreffende persoonsgegevens geheel of\ngedeeltelijk worden uitgesteld en beperkt"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-fb94f78a464022bd32754c20","quote":"De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de\nopvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de\nprocedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-2d7870e25fbe4b2dd60df952","quote":"gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een\ncontrole of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door\nde voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-2d7870e25fbe4b2dd60df952","quote":"Deze afwijkingen gelden voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het\nonderzoek of de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van\npersonen dreigt te schenden."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"§ 3. Bij ontvangst van een verzoek tot inzage bevestigt de functionaris voor de gegevensbescherming van de\nverwerkingsverantwoordelijke de ontvangst hiervan."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of\njuridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de\nGegevensbeschermingsautoriteit."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over\nde mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te\nstellen."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,\neerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-4353836d43fedffa3eba085d","quote":"Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene\npas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in\nvoorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-4353836d43fedffa3eba085d","quote":"Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de\nrechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste."},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-4353836d43fedffa3eba085d","quote":"Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de\nbevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de\nbetrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het\nonderzoek.]1"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-2d7870e25fbe4b2dd60df952","quote":"De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die los staan van het voorwerp\nvan het onderzoek dat of van de controle die de weigering of beperking van inzage rechtvaardigt."},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"kan achterwege worden gelaten\nwanneer de verstrekking daarvan één van de doelstellingen genoemd in § 1, tweede lid, zou ondermijnen."},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere\nweigering of beperking van zijn recht op inzage van de hem betreffende gegevens alsook van de redenen voor\ndeze weigering of beperking."},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-a2ba7eb2253918492b933d0c","quote":"kan die termijn indien nodig met\nnog eens twee maanden worden verlengd. De verwerkingsverantwoordelijke stelt de betrokkene binnen één\nmaand na ontvangst van het verzoek in kennis van deze verlenging en van de redenen van het uitstel."},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-2d7870e25fbe4b2dd60df952","quote":"De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke artikel 15 van\nde algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één jaar\nvanaf de ontvangst van het verzoek dat is ingediend met toepassing van artikel 15."},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-4353836d43fedffa3eba085d","quote":"(1)<Ingevoegd bij W 2018-09-05/01, art. 63, 030; Inwerkingtreding : 10-09-2018>"},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-4353836d43fedffa3eba085d","quote":"(2)<W 2023-05-13/17, art. 34, 060; Inwerkingtreding : 22-06-2023>"},{"id":"e19","sourceId":"social-penal-code-2010","passageId":"p-f467f07497c2f726acfccbc4","quote":"met een maximale bewaartermijn die [2 vijf jaar]2\nna de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen\ndie voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag\noverschrijden."}],"actor":{"text":"The social inspection services and the other services listed in § 1, as controllers of the personal data.","evidenceIds":["e1"]},"action":{"text":"May wholly or partly postpone and limit the right of access of art. 15 of the General Data Protection Regulation, to safeguard the general-interest objectives of social security.","evidenceIds":["e1"]},"conditions":[{"text":"The processing serves the preparation, organisation, management and follow-up of investigations by these services, including procedures for an administrative fine or sanction.","evidenceIds":["e2"]},{"text":"The derogation applies while the person is under control or investigation or related preparatory work, and while the listed services handle the documents to bring proceedings.","evidenceIds":["e3"]},{"text":"It applies only insofar as using the right would harm the control, the investigation or the preparatory work, or threatens to breach the secrecy of the criminal investigation or the safety of persons.","evidenceIds":["e4"]},{"text":"The data protection officer of the controller confirms receipt of the request, gives the factual or legal reasons, keeps them available for the Data Protection Authority, and informs the person of the possibility of a complaint to that Authority and an appeal to a court.","evidenceIds":["e5","e6","e7"]},{"text":"The exception is lifted at once after the control or investigation is closed, except in the two cases of transfer below.","evidenceIds":["e8"]},{"text":"If the file goes to the judicial authorities, the rights are restored only after their authorisation or after the judicial phase has ended and, where applicable, after the service for administrative fines has decided. Information gathered on the instructions of the judicial authorities may be disclosed only with their express authorisation.","evidenceIds":["e9","e10"]},{"text":"If the file goes to the administration or institution that decides on the findings, the rights are restored only after that decision.","evidenceIds":["e11"]}],"exceptions":[{"text":"The derogation does not cover data unrelated to the subject of the investigation or control that justifies it.","evidenceIds":["e12"]},{"text":"The information about a refusal or limitation may be omitted if giving it would undermine one of the objectives named in § 1, second paragraph.","evidenceIds":["e13"]}],"timing":[{"text":"The data protection officer informs the person in writing of a refusal or limitation and its reasons, without delay and at the latest one month after receipt of the request. That period can be extended by two months where needed; the controller informs the person of the extension and its reasons within one month after receipt.","evidenceIds":["e14","e15"]},{"text":"The preparatory work during which the right is not applied may last at most one year from receipt of the request. This limit is stated for the preparatory work only.","evidenceIds":["e16"]},{"text":"Inserted from 10 September 2018 and amended from 22 June 2023 according to the publisher.","evidenceIds":["e17","e18"]}],"quantities":[{"text":"Data resulting from the derogation are kept no longer than necessary and at most five years after the final end of the proceedings and appeals. Exceptions apply to archiving, research and statistics.","evidenceIds":["e19"]}],"limitations":["Art. 23 of the General Data Protection Regulation sets its own requirements for such restrictions, including necessity and proportionality. They were not examined for this record, and whether a restriction is justified in a given case is UNKNOWN.","These rules apply to the inspection services as controllers. They do not allow an employer to refuse a request of a worker.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","Split on 23 December 2026 from lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b; this record states only the right of access (art. 100/15).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b","evidenceIds":["e1"],"note":"Atomic successor: the right of access (art. 100/15)."}]}
```

## lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad

- inputSha256: `4706e0efa629a6df8159f1a4617bf8e5da9c588d425f1d5e86ce327e8bd1696d`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-2fa7ce98a7e12b02d507e30e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-6613a4be49ceb79993dc5fac (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-d28623f96ffa02d76d29b474 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-6648b13f702164d72174f466 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-c5b80920468211aba5e8cc14 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-59659a2e4b5cd14d5a6e1bd4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-9821ac0879adc3b2676e99bd (context), flemish-vlarel-2010/p-e00d196c29741582874d3a6e (context), flemish-vlarel-2010/p-83cc2f4d52fb3f634ae36861 (cited), flemish-vlarel-2010/p-d952434149ff1c8eae488079 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad","kind":"reference","title":"Enforcement decree of 23 May 2025, art. 16: failure to meet the listed VLAREL obligations, such as signing documents and the recognition statement of a laboratory, is an infringement","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-6613a4be49ceb79993dc5fac","versionStart":"2026-11-03","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu (VLAREL), wordt beschouwd als een inbreuk:"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-6613a4be49ceb79993dc5fac","versionStart":"2026-11-03","quote":"34, §4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-c5b80920468211aba5e8cc14","versionStart":"2026-11-03","quote":"49, eerste zin | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt een erkenningslogo aangebracht en wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-83cc2f4d52fb3f634ae36861","versionStart":"2011-01-01","quote":"Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-6613a4be49ceb79993dc5fac","versionStart":"2026-11-03","quote":"ART 16. (vanaf 2026-11-03)"}],"actor":{"text":"A recognised person or recognised laboratory on which VLAREL places one of the listed obligations.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Commits an infringement by not meeting a VLAREL obligation listed in art. 16 of the enforcement decree of 23 May 2025.","evidenceIds":["e1"]},"conditions":[{"text":"Listed is that the recognised person signs the certificates, findings, reports and other documents (VLAREL art. 34, § 4, second sentence).","evidenceIds":["e2"]},{"text":"Listed is that reports and other documents of a recognised laboratory carry a recognition logo and state clearly for which samplings, measurements, tests and analyses it is recognised and for which not (VLAREL art. 49, first sentence).","evidenceIds":["e3"]}],"timing":[{"text":"The decree of 12 December 2008, whose annex XXII held the earlier list, is repealed by art. 20, 2°, in the version from 1 April 2026.","evidenceIds":["e4","e5"]},{"text":"The version of art. 16 quoted here is dated from 3 November 2026.","evidenceIds":["e6"]}],"limitations":["The two obligations are examples. Art. 16 lists many others, which are not restated here.","The earlier list in annex XXII, added from 1 January 2011, did not mention the recognition logo. Its text is kept in the split record.","Sanctions and the procedure are not covered.","The obligation rests on the recognised person or laboratory, not on a company that hires it.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","Split on 23 December 2026 from lk-631d9121-aeec-4d2e-9507-653e896cea07; this record states only the current list of VLAREL obligations whose breach is an infringement.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-631d9121-aeec-4d2e-9507-653e896cea07","evidenceIds":["e1"],"note":"Atomic successor: the current list of VLAREL obligations whose breach is an infringement."}]}
```

## lk-ee1f8484-bc59-401a-bf68-71aac119f223

- inputSha256: `71f87df0cc9f0c432547655895b33f843a18a1fe51ca90cd18923e5418ee4c20`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (context), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (context), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (cited), flemish-vlarel-2010/p-ee65ef8e6b5eb45aab9672b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee1f8484-bc59-401a-bf68-71aac119f223","kind":"deadline","title":"VLAREL art. 55, § 3/1: the recognition of a soil remediation expert lapses after ninety consecutive days without a person with the required signing authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-92c93f871f810ae9ca235d5a","versionStart":"2027-01-01","quote":"§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :"}],"actor":{"text":"A soil remediation expert of type 1 or type 2 recognised under art. 6, 6°.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Loses the recognition by operation of law.","evidenceIds":["e1"]},"conditions":[{"text":"Type 1: for ninety consecutive days the expert has no person with an individual signing authority under art. 53/4, § 2, first subparagraph.","evidenceIds":["e2"]},{"text":"Type 2: the same period without a person with an individual signing authority under art. 53/4, § 2, second subparagraph.","evidenceIds":["e3"]}],"timing":[{"text":"The quoted version is dated from 1 January 2025 to 31 December 2026. The version from 1 January 2027 has the same rule.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Ninety consecutive days.","evidenceIds":["e2","e3"]}],"limitations":["The exception for force majeure in § 3 concerns training and tests and does not mention this ground.","Art. 53/4 was not examined for this record.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","The record does not show that any expert is recognised.","Split on 23 December 2026 from lk-7d67a560-96d0-4bf9-847d-2d2765587650; this record states only the lapse for soil remediation experts (§ 3/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7d67a560-96d0-4bf9-847d-2d2765587650","evidenceIds":["e1"],"note":"Atomic successor: the lapse for soil remediation experts (§ 3/1)."}]}
```

## lk-fd221473-003b-4b93-94df-b2f41cba2335

- inputSha256: `38fb8d32fdb1140459fd9e3304f8d8892625eaa71255119400dd3217c502822b`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-b9c7ba80daa455162db6f616 (context), social-penal-code-2010/p-35cc91203df1c3730eb7aa5e (cited), social-penal-code-2010/p-b712e8e9e4a96f5b9cedcbad (cited), social-penal-code-2010/p-c5b65155fefc4b90e60de39b (cited), social-penal-code-2010/p-fba491291268853f372377d1 (cited), social-penal-code-2010/p-833bfbf2ee87a691ff9d4faf (cited), social-penal-code-2010/p-fb94f78a464022bd32754c20 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd221473-003b-4b93-94df-b2f41cba2335","kind":"exception","title":"Social Penal Code, art. 100/14: the right to information can be postponed, limited or excluded during social inspections","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-35cc91203df1c3730eb7aa5e","quote":"om de doelstellingen van algemeen belang van\nde sociale zekerheid te waarborgen, en voor zover artikel 14, § 5, d), in het specifieke geval niet kan worden\ningeroepen, kan het recht op informatie worden uitgesteld, beperkt of uitgesloten"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-35cc91203df1c3730eb7aa5e","quote":"De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de\nopvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de\nprocedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-c5b65155fefc4b90e60de39b","quote":"gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een\ncontrole of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door\nde voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-c5b65155fefc4b90e60de39b","quote":"Deze afwijkingen gelden voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het\nonderzoek of de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van\npersonen dreigt te schenden."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"§ 3. Bij ontvangst van een verzoek betreffende het meedelen van de te verstrekken informatie bedoeld in § 2,\nderde lid, bevestigt de functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke de\nontvangst hiervan."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of\njuridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de\nGegevensbeschermingsautoriteit."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over\nde mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te\nstellen."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-833bfbf2ee87a691ff9d4faf","quote":"uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-833bfbf2ee87a691ff9d4faf","quote":"Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene\npas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in\nvoorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-833bfbf2ee87a691ff9d4faf","quote":"Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de\nrechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste."},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-833bfbf2ee87a691ff9d4faf","quote":"Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de\nbevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de\nbetrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het\nonderzoek.]1"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-c5b65155fefc4b90e60de39b","quote":"De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op gegevens die los staan van het voorwerp van\nhet onderzoek dat of van de controle die de weigering of beperking van informatie rechtvaardigt."},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"kan achterwege worden gelaten wanneer de verstrekking daarvan één van de"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere\nweigering of beperking van informatie, alsook over de redenen voor deze weigering of beperking."},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-fba491291268853f372377d1","quote":"kan die termijn indien nodig met nog eens twee maanden worden verlengd. De\nverwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek in kennis van\ndeze verlenging en van de redenen van het uitstel."},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-c5b65155fefc4b90e60de39b","quote":"De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke de artikelen 13\nen 14 van de algemene verordening gegevensbescherming niet van toepassing zijn, mag niet meer bedragen\ndan één jaar vanaf de ontvangst van een verzoek betreffende het meedelen van de te verstrekken informatie\nmet toepassing van deze artikelen 13 en 14."},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-833bfbf2ee87a691ff9d4faf","quote":"(1)<Ingevoegd bij W 2018-09-05/01, art. 61, 030; Inwerkingtreding : 10-09-2018>"},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-833bfbf2ee87a691ff9d4faf","quote":"(2)<W 2023-05-13/17, art. 33, 060; Inwerkingtreding : 22-06-2023>"},{"id":"e19","sourceId":"social-penal-code-2010","passageId":"p-b712e8e9e4a96f5b9cedcbad","quote":"met een maximale bewaartermijn die [2 vijf jaar]2\nna de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen\ndie voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag\noverschrijden."}],"actor":{"text":"The social inspection services and the other services listed in § 1, as controllers of the personal data.","evidenceIds":["e1"]},"action":{"text":"May postpone, limit or exclude the right to information of arts. 13 and 14 of the General Data Protection Regulation, to safeguard the general-interest objectives of social security.","evidenceIds":["e1"]},"conditions":[{"text":"The processing serves the preparation, organisation, management and follow-up of investigations by these services, including procedures for an administrative fine or sanction.","evidenceIds":["e2"]},{"text":"This is possible only insofar as art. 14(5)(d) of that Regulation cannot be invoked in the specific case.","evidenceIds":["e1"]},{"text":"The derogation applies while the person is under control or investigation or related preparatory work, and while the listed services handle the documents to bring proceedings.","evidenceIds":["e3"]},{"text":"It applies only insofar as using the right would harm the control, the investigation or the preparatory work, or threatens to breach the secrecy of the criminal investigation or the safety of persons.","evidenceIds":["e4"]},{"text":"The data protection officer of the controller confirms receipt of the request, gives the factual or legal reasons, keeps them available for the Data Protection Authority, and informs the person of the possibility of a complaint to that Authority and an appeal to a court.","evidenceIds":["e5","e6","e7"]},{"text":"The exception is lifted at once after the control or investigation is closed, except in the two cases of transfer below.","evidenceIds":["e8"]},{"text":"If the file goes to the judicial authorities, the rights are restored only after their authorisation or after the judicial phase has ended and, where applicable, after the service for administrative fines has decided. Information gathered on the instructions of the judicial authorities may be disclosed only with their express authorisation.","evidenceIds":["e9","e10"]},{"text":"If the file goes to the administration or institution that decides on the findings, the rights are restored only after that decision.","evidenceIds":["e11"]}],"exceptions":[{"text":"The derogation does not cover data unrelated to the subject of the investigation or control that justifies it.","evidenceIds":["e12"]},{"text":"The information about a refusal or limitation may be omitted if giving it would undermine one of the objectives named in § 1, second paragraph.","evidenceIds":["e13"]}],"timing":[{"text":"The data protection officer informs the person in writing of a refusal or limitation and its reasons, without delay and at the latest one month after receipt of the request. That period can be extended by two months where needed; the controller informs the person of the extension and its reasons within one month after receipt.","evidenceIds":["e14","e15"]},{"text":"The preparatory work during which the right is not applied may last at most one year from receipt of the request. This limit is stated for the preparatory work only.","evidenceIds":["e16"]},{"text":"Inserted from 10 September 2018 and amended from 22 June 2023 according to the publisher.","evidenceIds":["e17","e18"]}],"quantities":[{"text":"Data resulting from the derogation are kept no longer than necessary and at most five years after the final end of the proceedings and appeals. Exceptions apply to archiving, research and statistics.","evidenceIds":["e19"]}],"limitations":["Art. 23 of the General Data Protection Regulation sets its own requirements for such restrictions, including necessity and proportionality. They were not examined for this record, and whether a restriction is justified in a given case is UNKNOWN.","These rules apply to the inspection services as controllers. They do not allow an employer to refuse a request of a worker.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","Split on 23 December 2026 from lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b; this record states only the right to information (art. 100/14).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b","evidenceIds":["e1"],"note":"Atomic successor: the right to information (art. 100/14)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarel-2010 p-703c7f8145ff1a2b35f861e6 (cited by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
ART. 55. (vanaf 2025-01-01 tot 2026-12-31)
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (cited by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-838bfd55a70c736453870119 (context by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
- boorbedrijf
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
BIJLAGE 23 (vanaf 2025-03-02)
Bijlage 23. Onderdelen van de opleiding voor de monsternemer, vermeld in artikel 53/1, §6, en 53/2, §6
De opleiding bestaat uit ten minste de volgende onderdelen:
1° een theoretisch onderdeel:
a) de kwaliteitsprocedures en technische procedures van het erkende laboratorium in wiens opdracht de monsternemer monsternames wenst uit te voeren en dit met betrekking tot het nemen van bodemmonsters conform het BOC of het BAM;
b) het VLAREL inzake de registratie als monsternemer;
c) het BAM inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
d) het BOC inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
2° een praktisch onderdeel:
a) het correct uitvoeren van een monstername conform het BAM voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
b) het correct uitvoeren van een monstername conform het BOC voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
c) de bewaring en het transport van bodemmonsters;
d) de bediening en het onderhoud van alle apparatuur in het kader van monsternames.
```

### flemish-vlarel-2010 p-79cff4229780f473ec515fbb (context by lk-1b03d918-10ed-4611-b81c-40d385874420)

```text
ART. 55. (vanaf 2027-01-01)
```

### flemish-vlarel-2010 p-5e66257c3c50671a5a39ea76 (cited by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-40af349db8ce4902ccd16f5e (cited by lk-1b03d918-10ed-4611-b81c-40d385874420, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (cited by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (cited by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (context by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a)

```text
ART. 6. (vanaf 2026-01-01 tot 2026-12-10)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-92c93f871f810ae9ca235d5a (cited by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-ee65ef8e6b5eb45aab9672b2 (cited by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a, lk-ee1f8484-bc59-401a-bf68-71aac119f223)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-c59e8ec2abe1a2f8560d0dcb (context by lk-20ff3e09-ffc1-4964-9cad-c01b7ffb236a)

```text
ART. 94. (vanaf 2027-01-01)
...
```

### social-penal-code-2010 p-4353836d43fedffa3eba085d (cited by lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f, lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999)

```text
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de
betrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het
onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 63, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 34, 060; Inwerkingtreding : 22-06-2023>
Afdeling 3. [1 - Het recht op rectificatie.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 64, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-f09fd321a6eb0d18622cb78b (cited by lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f, lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999)

```text
Art. 100/16.[2 Het recht op rectificatie]2
[1 § 1. In afwijking van artikel 16 van verordening (EU) 2016/679 van 27 april 2016 van het Europees Parlement
en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van
persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG
(algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van de sociale
zekerheid te waarborgen, kan het recht op rectificatie worden uitgesteld, beperkt of uitgesloten voor wat betreft
verwerkingen van persoonsgegevens waarvan hetzij de sociale inspectiediensten bedoeld in het Sociaal
Strafwetboek en in het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en
88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010
houdende bepalingen van het sociaal strafrecht, hetzij [2 de Directie van de administratieve geldboeten of de
Pagina 56 van 130 Copyright Belgisch S taatsblad 10-09-2026
Directie van het epv en het eDossier van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal
Overleg]2, hetzij de Dienst administratieve geldboeten of de Directie eerlijke concurrentie van het Rijksinstituut
voor sociale verzekeringen der zelfstandigen, hetzij de inspectiedienst voor de controle van de sociale
verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor administratieve controle of de Dienst voor
geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte- en invaliditeitsverzekeringen, hetzij de
Sociale Inlichtingen- en Opsporingsdienst de verwerkingsverantwoordelijke zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### social-penal-code-2010 p-ca5c3a6c23dd9864bf223f67 (cited by lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f)

```text
bevoegde diensten, tot doel hebben.
Onverminderd de bewaring noodzakelijk voor de verwerking met het oog op archivering in het algemeen
belang, wetenschappelijk of historisch onderzoek of statistische doeleinden bedoeld in artikel 89 van verordening
(EU) 2016/679 van 27 april 2016 van het Europees Parlement en de Raad betreffende de bescherming van
natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van
die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming), worden de
persoonsgegevens die voortkomen uit de in het eerste lid bedoelde afwijking niet langer bewaard dan
noodzakelijk voor de doeleinden waarvoor zij worden verwerkt, met een maximale bewaartermijn die [2 vijf jaar]2
na de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen
die voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag
overschrijden. [2 Deze gegevens kunnen bewaard blijven na anonimisering of minstens pseudonimisering indien
anonimisering niet voldoet voor de beoogde finaliteit van statistische doelstellingen en wetenschappelijk of
historisch onderzoek. De gepseudonimiseerde gegevens kunnen slechts bewaard blijven zolang doeleinden van
wetenschappelijk of historisch onderzoek of statistiek daartoe nopen.]2
```

### social-penal-code-2010 p-cdd63c81e2a442560113aab4 (cited by lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f)

```text
§ 2. Deze afwijking geldt gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle
of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door de
voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten alsook gedurende de
periode waarin [2 de Directie van de administratieve geldboeten of de Directie van het epv en het eDossier van de
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, de Dienst administratieve geldboeten of
de Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, de
inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de stukken afkomstig van de
sociale inspectiediensten behandelt om de vervolgingen hieromtrent in te stellen.
Deze afwijking geldt voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het onderzoek,
de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van personen dreigt te
schenden.
De duur van de voorbereidende werkzaamheden, bedoeld in paragraaf 2, tweede lid, gedurende dewelke artikel
16 van de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één
jaar vanaf de ontvangst van het verzoek dat is ingediend met toepassing van dit artikel 16.
De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die losstaan van het doel van het
onderzoek dat of van de controle die de weigering of beperking van rectificatie rechtvaardigt.
```

### social-penal-code-2010 p-11a2dc6dbc9b1fd65e6ddeee (cited by lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f)

```text
§ 3. Bij ontvangst van een verzoek tot rectificatie bevestigt de functionaris voor de gegevensbescherming van
de verwerkingsverantwoordelijke de ontvangst hiervan.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke informeert de betrokkene
schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere
weigering of beperking van zijn recht op rectificatie alsook van de redenen voor deze weigering of beperking. Die
informatie over de weigering of beperking kan achterwege worden gelaten wanneer de verstrekking daarvan één
van de doelstellingen genoemd in § 1, tweede lid, zou ondermijnen. Afhankelijk van de complexiteit van de
verzoeken en van het aantal verzoeken kan die termijn indien nodig met nog eens twee maanden worden
verlengd. De verwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek
in kennis van deze verlenging en van de redenen voor het uitstel.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over
de mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te
stellen.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of
juridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de
Gegevensbeschermingsautoriteit.
Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,
eerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
```

### social-penal-code-2010 p-625f20fd330ce7c43e7d963f (cited by lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f, lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5)

```text
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Pagina 57 van 130 Copyright Belgisch S taatsblad 10-09-2026
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de
betrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het
onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 65, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 35, 060; Inwerkingtreding : 22-06-2023>
Afdeling 4. [1 - Het recht op beperking van de verwerking.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 66, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-713da5a7a92f16fee0278c0a (cited by lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f, lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5)

```text
Art. 100/17.[2 Uitstel, beperking of uitsluiting van het recht op beperking van de verwerking]2
[1 § 1. In afwijking van artikel 18 van verordening (EU) 2016/679 van 27 april 2016 van het Europees Parlement
en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van
persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG
(algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van de sociale
zekerheid te waarborgen, kan het recht op beperking van de verwerking worden uitgesteld, beperkt of
uitgesloten, voor wat betreft verwerkingen van persoonsgegevens waarvan hetzij de sociale inspectiediensten
bedoeld in het Sociaal Strafwetboek en in het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16,
13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van
de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, hetzij [2 de Directie van de
administratieve geldboeten of de Directie van het epv en het eDossier van de Federale Overheidsdienst
Werkgelegenheid, Arbeid en Sociaal Overleg]2, hetzij de Dienst administratieve geldboeten of de Directie eerlijke
concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, hetzij de inspectiedienst voor de
controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor administratieve controle of
de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte- en
invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de verwerkingsverantwoordelijke
zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8be5beafe9774b5a31875a07 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART 39. (vanaf 2026-12-11)
In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, vervangen bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-1e784e4c92e42ce37f2befa9 (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART 40. (vanaf 2026-12-11)
In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8e4e9c2364a21f1ef45e9a50 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART 41. (vanaf 2026-12-11)
In artikel 1, 1° van Bijlage 3 bij het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt tussen de zinsnede “titel III” en de zinsnede “van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid” de zinsnede “titel IX” ingevoegd.
BIJLAGE 1 (vanaf 2026-12-11)
Vervanging van bijlage 2.5.3.1 bij het besluit van de Vlaamse Regering tot wijziging van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.1. Luchtkwaliteitsnormen
Afdeling 1. Grenswaarden voor de bescherming van de gezondheid van de mens
Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt
middelingstijd | grenswaarde
PM2,5
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden
kalenderjaar | 10 µg/m³
PM10
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden
kalenderjaar | 20 μg/m3
stikstofdioxide (NO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 200 μg/m3 overschreden
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 µg/m3 overschreden
kalenderjaar | 20 μg/m3
zwaveldioxide (SO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 350 μg/m3 overschreden
```

### flemish-vlarel-2010 p-9b5e68cee2f72f0f9e49c5c4 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-adf5222c998169ea3903e6c8 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarel-2010 p-249bc6a48b44d16b96006a10 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-14aee1e494f1d917ca142080 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-90dca65d0595dbe20a64e255 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3°...;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.2.2, §2 en 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
```

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-ae87c213ab2f86a7df251f40 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
```

### social-penal-code-2010 p-9a97a2a57c6689745849a4f9 (cited by lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5)

```text
bevoegde diensten, tot doel hebben.
Onverminderd de bewaring noodzakelijk voor de verwerking met het oog op archivering in het algemeen
belang, wetenschappelijk of historisch onderzoek of statistische doeleinden bedoeld in artikel 89 van verordening
(EU) 2016/679 van 27 april 2016 van het Europees Parlement en de Raad betreffende de bescherming van
natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van
die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming), worden de
persoonsgegeven die voortkomen uit de in het eerste lid bedoelde afwijking niet langer bewaard dan noodzakelijk
voor de doeleinden waarvoor zij worden verwerkt, met een maximale bewaartermijn die [2 vijf jaar]2 na de
definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen die
voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag overschrijden.
[2 Deze gegevens kunnen bewaard blijven na anonimisering of minstens pseudonimisering indien anonimisering
niet voldoet voor de beoogde finaliteit van statistische doelstellingen en wetenschappelijk of historisch
onderzoek. De gepseudonimiseerde gegevens kunnen slechts bewaard blijven zolang doeleinden van
wetenschappelijk of historisch onderzoek of statistiek daartoe nopen.]2
```

### social-penal-code-2010 p-28a869820e5092b1495bd5f1 (cited by lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5)

```text
§ 2. Deze afwijking geldt gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle
of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door de
voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten alsook gedurende de
periode waarin [2 de Directie van de administratieve geldboeten of de Directie van het epv en het eDossier van de
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, de Dienst administratieve geldboeten of
de Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, de
inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de stukken afkomstig van de
sociale inspectiediensten behandelt om de vervolgingen hieromtrent in te stellen.
Deze afwijking geldt voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het onderzoek of
de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van personen dreigt te
schenden.
De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke artikel 18 van
de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één jaar
vanaf de ontvangst van het verzoek dat is ingediend in toepassing van dit artikel 18.
De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp
van het onderzoek dat of van de controle die de weigering van de beperking van de verwerking rechtvaardigt.
```

### social-penal-code-2010 p-699213a143fc8b48af97ad9a (cited by lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5)

```text
§ 3. Bij ontvangst van een verzoek tot beperking van de verwerking bevestigt de functionaris voor de
gegevensbescherming van de verwerkingsverantwoordelijke de ontvangst hiervan.
Pagina 58 van 130 Copyright Belgisch S taatsblad 10-09-2026
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke informeert de betrokkene
schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere
weigering of beperking van zijn recht op beperking van de verwerking van de hem betreffende
persoonsgegevens alsook van de redenen voor deze weigering of beperking. Die informatie over de weigering of
beperking kan achterwege worden gelaten wanneer de verstrekking daarvan één van de doelstellingen genoemd
in § 1, tweede lid, zou ondermijnen. Afhankelijk van de complexiteit van de verzoeken en van het aantal
verzoeken kan die termijn indien nodig met nog eens twee maanden worden verlengd. De
verwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek in kennis van
deze verlenging en van de redenen voor het uitstel.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over
de mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te
stellen.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of
juridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de
Gegevensbeschermingsautoriteit.
Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,
eerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de
```

### social-penal-code-2010 p-2c9274340d5d4490480358f1 (cited by lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5)

```text
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten pas hersteld
nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 67, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 36, 060; Inwerkingtreding : 22-06-2023>
TITEL 6. - Bestraffing van de inbreuken in het algemeen
HOOFDSTUK 1. - Algemeen
```

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (context by lk-9e4453b1-824d-4005-96a9-d600ae3eb6c5)

```text
Art. 101.[1 De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
```

### social-penal-code-2010 p-833bfbf2ee87a691ff9d4faf (cited by lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999, lk-fd221473-003b-4b93-94df-b2f41cba2335)

```text
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de
betrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het
onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 61, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 33, 060; Inwerkingtreding : 22-06-2023>
Afdeling 2. [1 - Het recht op inzage van persoonsgegevens.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 62, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-fb94f78a464022bd32754c20 (cited by lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999, lk-fd221473-003b-4b93-94df-b2f41cba2335)

```text
Art. 100/15.[2 Het recht op inzage van persoonsgegevens]2
[1 § 1. In afwijking van artikel 15 van verordening (EU) 2016/679 van 27 april 2016 van het Europees Parlement
en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van
persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG
(algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van de sociale
zekerheid te waarborgen, kan het recht op inzage van de hem betreffende persoonsgegevens geheel of
gedeeltelijk worden uitgesteld en beperkt voor wat betreft verwerkingen van persoonsgegevens waarvan hetzij
de sociale inspectiediensten bedoeld in het Sociaal Strafwetboek en in het koninklijk besluit van 1 juli 2011 tot
uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de
datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, hetzij [2
de Directie van de administratieve geldboeten of de Directie van het epv en het eDossier van de Federale
Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, hetzij de Dienst administratieve geldboeten of de
Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, hetzij de
inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de verwerkingsverantwoordelijke
zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### social-penal-code-2010 p-f467f07497c2f726acfccbc4 (cited by lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999)

```text
bevoegde diensten, tot doel hebben.
Onverminderd de bewaring noodzakelijk voor de verwerking met het oog op archivering in het algemeen
belang, wetenschappelijk of historisch onderzoek of statistische doeleinden bedoeld in artikel 89 van verordening
(EU) 2016/679 van 27 april 2016 van het Europees Parlement en de Raad betreffende de bescherming van
natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van
die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming), worden de
persoonsgegevens die voortkomen uit de in het eerste lid bedoelde afwijking niet langer bewaard dan
noodzakelijk voor de doeleinden waarvoor zij worden verwerkt, met een maximale bewaartermijn die [2 vijf jaar]2
na de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen
die voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag
overschrijden. [2 Deze gegevens kunnen bewaard blijven na anonimisering of minstens pseudonimisering indien
anonimisering niet voldoet voor de beoogde finaliteit van statistische doelstellingen en wetenschappelijk of
historisch onderzoek. De gepseudonimiseerde gegevens kunnen slechts bewaard blijven zolang doeleinden van
wetenschappelijk of historisch onderzoek of statistiek daartoe nopen.]2
Pagina 55 van 130 Copyright Belgisch S taatsblad 10-09-2026
```

### social-penal-code-2010 p-2d7870e25fbe4b2dd60df952 (cited by lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999)

```text
§ 2. Deze afwijkingen gelden gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een
controle of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door
de voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten, alsook gedurende
de periode waarin [2 de Directie van de administratieve geldboeten of de Directie van het epv en het eDossier van
de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, de Dienst administratieve geldboeten
of de Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, de
inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de stukken afkomstig van de
sociale inspectiediensten behandelt om de vervolgingen hieromtrent in te stellen.
Deze afwijkingen gelden voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het
onderzoek of de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van
personen dreigt te schenden.
De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke artikel 15 van
de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één jaar
vanaf de ontvangst van het verzoek dat is ingediend met toepassing van artikel 15.
De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die los staan van het voorwerp
van het onderzoek dat of van de controle die de weigering of beperking van inzage rechtvaardigt.
```

### social-penal-code-2010 p-a2ba7eb2253918492b933d0c (cited by lk-b0aa5fc0-cd70-448e-a121-892a1e8b5999)

```text
§ 3. Bij ontvangst van een verzoek tot inzage bevestigt de functionaris voor de gegevensbescherming van de
verwerkingsverantwoordelijke de ontvangst hiervan.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke informeert de betrokkene
schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere
weigering of beperking van zijn recht op inzage van de hem betreffende gegevens alsook van de redenen voor
deze weigering of beperking. Die informatie over de weigering of beperking kan achterwege worden gelaten
wanneer de verstrekking daarvan één van de doelstellingen genoemd in § 1, tweede lid, zou ondermijnen.
Afhankelijk van de complexiteit van de verzoeken en van het aantal verzoeken kan die termijn indien nodig met
nog eens twee maanden worden verlengd. De verwerkingsverantwoordelijke stelt de betrokkene binnen één
maand na ontvangst van het verzoek in kennis van deze verlenging en van de redenen van het uitstel.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over
de mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te
stellen.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of
juridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de
Gegevensbeschermingsautoriteit.
Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,
eerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2fa7ce98a7e12b02d507e30e (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
Art. 6.10.3.1, §2 | Operatoren van bestaande vast opgestelde zendantennes die kennisgevingsplichtig zijn geworden vanaf 31 juli 2022, dienen een kennisgeving in vóór 31 juli 2023. In afwijking van artikel 6.10.2.2bis, § 1, mag de exploitatie worden voortgezet. Een conformiteitsattest vermeld in artikel 6.10.2.2., afgeleverd voor 31 juli 2022 geldt als kennisgeving vermeld in artikel 6.10.2.2bis.
6.14.3, eerste lid | De netbeheerder van een hoogspanningsverbinding houdt een register bij dat de stroombelasting van de hoogspanningsverbindingen in kwartierwaarden bevat. Het voormelde register wordt actueel gehouden en bevat de belastingscijfers voor een periode van minstens één jaar. Als de hoogspanningsverbinding nog geen volledig jaar in gebruik is genomen, bevat het voormelde register alle beschikbare belastingscijfers vanaf de ingebruikname.
6.14.3, tweede lid | De netbeheerder houdt het register, vermeld in het eerste lid, ter beschikking van de toezichthouder of het departement. Op verzoek van de toezichthouder of het departement, bezorgt de netbeheerder een kopie van het register, vermeld in het eerste lid, dat is bijgewerkt tot en met de dag van het voormelde verzoek.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-6613a4be49ceb79993dc5fac (cited by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART 16. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu (VLAREL), wordt beschouwd als een inbreuk:
Algemene gebruikseisen
artikel | wettelijke verplichting
34, §2 | De erkende persoon past de normen en codes van goed praktijk toe die voor het gebruik van de erkenning in het Vlaamse Gewest van toepassing zijn.
34, §3 | De erkende persoon beschikt over een verzekering tot dekking van de burgerrechtelijke aansprakelijkheid, inclusief de beroepsaansprakelijkheid, ten gevolge van het gebruik van de erkenning. In afwijking hiervan zijn de opleidingscentra verzekerd voor de ongevallen, schade en de burgerrechtelijke aansprakelijkheid van leraren en studenten.
34, §4, eerste zin | De attesten, vaststellingen, verslagen en andere documenten die door een erkende persoon worden afgeleverd, zijn voldoende duidelijk en uitgebreid zodat het uit de lezing ervan mogelijk is om na te gaan of aan de reglementaire voorschriften is voldaan.
34, §4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon.
34, §5, eerste lid | De erkende persoon deelt elke wijziging in de identificatiegegevens, elke wijziging van de gegevens waardoor hij niet meer voldoet aan de erkenningsvoorwaarden of de gebruikseisen, of de definitieve stopzetting van het gebruik van de erkenning onverwijld mee aan de bevoegde afdeling.
34, §5, tweede lid | De erkende persoon stelt aan de bevoegde afdeling alle inlichtingen en documenten ter beschikking waar ze om vraagt met betrekking tot de erkenning en richt zich naar de instructies die door de bevoegde afdeling en de toezichthouders worden gegeven.
34, §6 | Het is de erkende persoon, zelfs na het beëindigen van zijn functie, verboden vertrouwelijke gegevens kenbaar te maken, waarvan hij ten gevolge van zijn opdrachten kennis heeft gekregen.
34, §7 | Overheidspersoneel kan zijn erkenning niet gebruiken als het met betrekking tot de erkenning of de taken van de erkenninghouder een adviserende, toezichthoudende of beslissende functie uitoefent.
34, §8 | De erkende persoon verleent zijn medewerking aan periodieke evaluaties die door de bevoegde afdeling worden opgezet.
34, §9 | De erkende persoon legt jaarlijks en dit ten laatste op 31 mei van het betreffende jaar een bewijs van betaling van de retributie, vermeld in artikel 54/1, §2, voor aan de bevoegde afdeling.
34, §10 | De erkende natuurlijke persoon toont op verzoek van de klant een geldig identiteitsbewijs.
Bijzondere gebruikseisen voor deskundigen
artikel | wettelijke verplichting
35, 1° | De erkende milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 6, 1°, a): 1° beschikt over het behoorlijk onderhouden materiaal dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de taken waarvoor de erkenning werd verkregen;
35, 2° | De erkende milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 6, 1°, a): 2° beschikt over de nodige vakliteratuur en technische gegevens over de uit te voeren taken met betrekking tot de erkenning;
35, 3° | De erkende milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 6, 1°, a): 3° bezorgt uiterlijk één maand na het opstellen van het attest van prototypekeuring van een houder, een permanent lekdetectiesysteem of een overvulbeveiliging als vermeld in respectievelijk bijlage 5.17.2, bijlage 5.17.3 en bijlage 5.17.7 van titel II van het VLAREM, een kopie van het attest of verslag dat hij opmaakt naar aanleiding van de prototypekeuring aan het departement;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-d28623f96ffa02d76d29b474 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
36, 1° | De erkende milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 6, 1°, b): 1° beschikt over het behoorlijk onderhouden materiaal dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de taken waarvoor de erkenning werd verkregen;
36, 2° | De erkende milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 6, 1°, b): 2° beschikt over de nodige vakliteratuur en technische gegevens over de uit te voeren taken met betrekking tot de erkenning;
37, 1° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 1° beschikt minstens over de apparatuur, vermeld in bijlage 8, die bij dit besluit is gevoegd;
37, 2° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 2° kan de nodige software voor het uitvoeren van zijn taken hanteren en de resultaten ervan correct interpreteren;
37, 3° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 3° houdt een kwaliteitshandboek bij dat minstens de inhoud, vermeld in bijlage 7, die bij dit besluit is gevoegd, bevat;
37, 4° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 4° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
37, 5° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 5° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de discipline geluid en trillingen door jaarlijks een bijscholing van minstens acht uur te volgen;
37, 6° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 6° keurt de sonometers die door de overheden, belast met de controle op de toepassing van de wet Geluidshinder en de uitvoeringsbesluiten ervan, worden aangeboden, en levert daarvan een attest af dat de deugdelijkheid en de nauwkeurigheid van de apparatuur waarborgt voor een periode van twaalf maanden;
37, 7° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 7° heeft geen rechtstreeks belang in een bedrijf dat apparaten, toestellen of andere akoestische producten die met geluidsmeting of lawaaibestrijding te maken hebben, fabriceert of verhandelt;
37, 8° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 8° houdt de logboeken en de procedures, vermeld in bijlage 7/1, die bij dit besluit is gevoegd, ten minste vijf jaar bij;
37, 9° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 9° kalibreert de meetapparatuur op de tijdstippen die hieronder aangegeven worden, en houdt de resultaten daarvan bij in een logboek: a) eerstelijnskalibratie: ijking van meetapparatuur voor en na elke meting; b) tweedelijnskalibratie: jaarlijkse reciproque ijking van meetapparatuur met behulp van een extern gekalibreerd referentiemeetapparaat; c) derdelijnskalibratie: tweejaarlijkse externe ijking van een referentiemeetapparaat;
37, 10° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2): 10° houdt de meetgegevens van onderzoeken in het kader van de erkenning ten minste vijf jaar bij.
38, 1°, eerste 18 woorden | De erkende MER-deskundige, vermeld in artikel 6, 1°, d): 1° beschikt over de nodige software voor het voorspellen van effecten van plannen en projecten op mens en milieu ...
38, 1°, laatste 9 woorden | De erkende MER-deskundige, vermeld in artikel 6, 1°, d): 1° ... kan die hanteren en de resultaten ervan correct interpreteren;
38, 2° | De erkende MER-deskundige, vermeld in artikel 6, 1°, d): 2° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
38, 3° | De erkende MER-deskundige, vermeld in artikel 6, 1°, d): 3° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de discipline waarvoor hij erkend is, door daarvoor jaarlijks een bijscholing van minstens acht uur te volgen per discipline;
39, 1°, eerste 22 woorden | De erkende VR-deskundige, vermeld in artikel 6, 1°, e): 1° beschikt over de nodige software voor het berekenen van risico's voor mens en milieu bij industriële ongevallen waarbij gevaarlijke stoffen betrokken zijn ...
39, 1°, laatste 9 woorden | De erkende VR-deskundige, vermeld in artikel 6, 1°, e): 1° ... kan die hanteren en de resultaten ervan correct interpreteren;
39, 2° | De erkende VR-deskundige, vermeld in artikel 6, 1°, e): 2° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
39, 3° | De erkende VR-deskundige, vermeld in artikel 6, 1°, e): 3° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake veiligheidsrapportage door daarvoor jaarlijks een bijscholing van minstens acht uur te volgen;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-6648b13f702164d72174f466 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
43/9, §8 | Het erkende opleidingscentrum, vermeld in paragraaf 1, behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling.
43/9, §9 | Het erkende opleidingscentrum, vermeld in paragraaf 1, zorgt ervoor dat de examenjuryleden goed op de hoogte zijn van de relevante examenmethoden en examendocumenten.
43/10, §1, eerste lid | Het erkende opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 6, 4°, l), organiseert de opleiding met het bijhorende examen voor personen die het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen willen behalen en organiseert, in voorkomend geval, de bijscholing en het bijscholingsexamen of, in voorkomend geval, het bijscholingsexamen voor personen die het certificaat van bijscholing voor klimaatregelingsapparatuur in bepaalde motorvoertuigen willen behalen. Het erkende opleidingscentrum bepaalt de inhoud van de opleiding en de bijscholing en het examen aan de hand van de onderwerpen, vermeld in de bijlage bij verordening nr. 307/2008.
43/10, §1, derde lid | Het examen bestaat uit twee onderdelen: 1° een theoretisch onderdeel; 2° een praktisch onderdeel.
43/10, §1, vijfde lid | Het erkende opleidingscentrum verifieert de identiteit van de deelnemer bij het examen aan de hand van een geldig identiteitsbewijs.
43/10, §2, eerste lid | Het erkende opleidingscentrum, vermeld in paragraaf 1, reikt binnen een maand na een examen een certificaat van bekwaamheid of, in voorkomend geval, van bijscholing voor klimaatregelingsapparatuur in bepaalde motorvoertuigen uit nadat een persoon de opleiding of, in voorkomend geval, de bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, of, in voorkomend geval, het bijscholingsexamen vermeld in paragraaf 1.
43/10, §2, tweede lid, eerste zin | Het certificaat bevat minstens de gegevens, vermeld in bijlage 14, die bij dit besluit is gevoegd.
43/10, §2, tweede lid, tweede zin | Voor de opmaak van het certificaat volgt het opleidingscentrum de instructies van de bevoegde afdeling.
43/10, §2, tweede lid, derde zin | Een kopie van het uitgereikte certificaat wordt gedurende ten minste vijf jaar bewaard en ter beschikking gehouden van de bevoegde afdeling en de toezichthouder.
43/10, §2, derde lid | Het erkende opleidingscentrum, vermeld in paragraaf 1, registreert binnen de maand na elk examen het certificaat via de elektronische weg die de bevoegde afdeling vastlegt, waarbij minstens de gegevens, vermeld in bijlage 15, 5° en 10°, die bij dit besluit is gevoegd, aan de bevoegde afdeling worden bezorgd.
43/10, §3, eerste zin | Het erkende opleidingscentrum, vermeld in paragraaf 1, stelt binnen de maand na elk examen een verslag van de examenzitting op.
43/10, §3, tweede zin | Dat verslag wordt ondertekend door de aanwezige examenjuryleden en bevat minstens de gegevens, vermeld in bijlage 15, die bij dit besluit is gevoegd.
43/10, §3, derde zin | Het verslag wordt gedurende ten minste vijf jaar bewaard en ter beschikking gehouden van de bevoegde afdeling en de toezichthouder.
43/10, §5 | Het erkende opleidingscentrum, vermeld in paragraaf 1, beschikt over de nodige infrastructuur, apparatuur, instrumenten en materialen om de opleiding, de bijscholing en de examens, vermeld in paragraaf 1, te organiseren.
43/10, §6 | Het erkende opleidingscentrum, vermeld in paragraaf 1, houdt een register bij met de resultaten van de examens van de voorbije vijf jaar.
43/10, §7, eerste zin | Het erkende opleidingscentrum, vermeld in paragraaf 1, brengt de bevoegde afdeling, minstens een maand voor een opleiding of bijscholing van start gaat , op de hoogte van de plaats en het tijdstip van de geplande opleiding en het bijhorend examen, bijscholing en het bijscholingsexamen of, in voorkomend geval, het bijscholingsexamen.
43/10, §7, tweede zin | Het erkende opleidingscentrum moet, als daarom wordt verzocht door de bevoegde afdeling, personeelsleden de mogelijkheid bieden om de opleidingen, bijscholingen en examens bij te wonen.
43/10, §8 | Het erkende opleidingscentrum, vermeld in paragraaf 1, behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling.
Bijzondere gebruikseisen voor laboratoria
artikel | wettelijke verplichting
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c5b80920468211aba5e8cc14 (cited by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad; excerpt; retrieve the complete passage with source.passages)

```text
[... 3029 characters before]
cumenten ter beschikking die ze vragen in het kader van de audit.
46, §3, tweede zin | Het erkende laboratorium geeft op verzoek van de bevoegde afdeling het nodige gevolg aan het auditverslag en legt in voorkomend geval een plan van aanpak met corrigerende maatregelen en termijnen van uitvoering voor aan de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest.
46, §3, vierde zin | Het erkende laboratorium voert de corrigerende maatregelen uit binnen de termijn die is opgenomen in het goedgekeurde plan van aanpak.
47, eerste zin | Het erkende laboratorium verleent op elk moment toegang tot het laboratorium aan de bevoegde afdeling en de bevoegde personeelsleden van het referentielaboratorium van het Vlaamse Gewest.
47, tweede zin | Het erkende laboratorium, vermeld in artikel 6, 5°, c), verleent bovendien op elk moment toegang tot het laboratorium aan de subentiteit van het Departement Omgeving, bevoegd voor bodembescherming.
48, eerste lid | Het erkende laboratorium beschikt voor ten minste één parameter per discipline waarvoor het erkend is, over een ISO/IEC 17025-accreditatie met betrekking tot de te volgen methoden, vermeld in artikel 45. Voor de overige parameters waarvoor het laboratorium erkend is, wordt ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toegepast.
48, tweede lid, 17e tot en met 34e woord | ... op voorwaarde dat het ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toepast: ...
49, eerste zin | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt een erkenningslogo aangebracht en wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet.
49, tweede zin | De verslagen en andere documenten worden gedurende ten minste vijf jaar bewaard en ter beschikking gehouden van de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest.
50, §1, eerste zin | Alle gegevens van de monsternemingen, metingen, beproevingen en analyses die nuttig kunnen zijn, worden bijgehouden en blijven op dusdanige wijze bewaard dat een controle mogelijk is, zowel op het verloop van de verrichtingen als op de wijze waarop de resultaten verkregen zijn.
50, §1, tweede zin | Die gegevens blijven gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest.
50, §2, eerste lid | Het erkende laboratorium stelt over de uitgevoerde monsternemingen, metingen, beproevingen en analyses telkens een verslag op dat op zijn minst de volgende gegevens bevat: 1° de naam en hoedanigheid van de persoon die de monsters genomen heeft, de volledige identificatie van de monsters en de datum van de monsterneming; 2° het resultaat van de uitgevoerde monsternemingen, metingen, beproevingen en analyses, met vermelding van de gebruikte methode, de meet- en analyseomstandigheden en, in voorkomend geval, de afwijkingen van de monsternemingsmethode, de meet- en analysemethode en de reden daarvoor.
50, §2, tweede lid, eerste zin | Als een erkend laboratorium als vermeld in artikel 6, 5°, e) of f), analyses heeft uitbesteed aan andere erkende laboratoria, vermeldt het an
[... 322 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-59659a2e4b5cd14d5a6e1bd4 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
52 | Het erkende laboratorium, vermeld in artikel 6, 5°, c), stelt de adviezen met betrekking tot het besluit van de Vlaamse Regering van 24 oktober 2014 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van de steunregelingen van het gemeenschappelijk landbouwbeleid op, conform de Code van goede praktijk bodembescherming.
53/1, §1, eerste zin | Voor bepaalde door de minister vastgestelde monsternemingen en analyses die uitgevoerd worden in het kader van het Mestdecreet of de uitvoeringsbesluiten ervan, wordt een aanmelding gedaan door het erkende laboratorium, vermeld in artikel 6, 5°, d), aan de Mestbank via een webapplicatie die de Mestbank ter beschikking stelt.
53/1, §2, eerste zin | Het erkende laboratorium, vermeld in artikel 6, 5°, d), bezorgt van elke aangemelde monsterneming de analyseresultaten aan de Mestbank.
53/1, §3, eerste lid | Het erkende laboratorium, vermeld in artikel 6, 5°, d), zorgt dat er een gps-datalogger gebruikt wordt bij de monsternemingen.
53/1, §3, tweede lid, eerste zin | Voor bepaalde door de minister vastgestelde monsternemingen worden de dataloggegevens in gps exchange format (gpx) bezorgd aan de Mestbank via een webapplicatie die de Mestbank ter beschikking stelt.
53/1, §4 | Het erkende laboratorium, vermeld in artikel 6, 5°, d), bewaart de resultaten van de kwaliteitscontrole als vermeld in het BAM gedurende ten minste vijf jaar en houdt deze ter beschikking van de Mestbank en het referentielaboratorium van het Vlaamse Gewest.
53/1, §5 | Het erkende laboratorium, vermeld in artikel 6, 5°, d), bewaart het gpx-bestand met de dataloggegevens en het monsternameformulier die de monsternemer aanlevert gedurende ten minste vijf jaar en houdt dat bestand en formulier ter beschikking van de Mestbank en het referentielaboratorium van het Vlaamse Gewest.
53/1, §6, eerste lid | Het erkende laboratorium, vermeld in artikel 6, 5°, d), organiseert een opleiding voor een monsternemer die geregistreerd wil worden. De onderdelen van de inhoud van de opleiding zijn opgenomen in bijlage 23, die bij dit besluit is gevoegd.
53/1, §6, tweede lid | Het erkende laboratorium reikt een bevoegdheidsverklaring uit aan een monsternemer nadat hij de opleiding gevolgd heeft en voldoet aan de eisen die het laboratorium vastgelegd heeft in de procedure voor de opleiding die in het kwaliteitssysteem van het erkende laboratorium opgenomen is.
53/1, §6, derde lid | Als het erkende laboratorium een monsternemer die het geregistreerd heeft, niet langer bevoegd acht, meldt het laboratorium dat onmiddellijk aan de Mestbank, met opgave van de reden waarom het de bevoegdheidsverklaring heeft ingetrokken.
53/1, §8 | Het erkende laboratorium, vermeld in artikel 6, 5°, d), zorgt dat bij de monsternemingen van de bodem de geregistreerde monsternemer conform het kwaliteitssysteem van het erkende laboratorium en het BAM werkt.
53/1, §9 | Het erkende laboratorium, vermeld in artikel 6, 5°, d), zorgt dat de geregistreerde monsternemer gedurende de monsternemingen over het nodige materiaal, vermeld in het BAM, beschikt.
53/2, eerste lid, eerste zin | Voor bepaalde door de minister vastgelegde monsternemingen en analyses die uitgevoerd worden in het kader van het besluit van de Vlaamse Regering van 24 oktober 2014 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van de steunregelingen van het gemeenschappelijk landbouwbeleid, moet het erkende laboratorium, vermeld in artikel 6, 5°, c), een rapportering van de analyseresultaten bezorgen aan de subentiteit van het Departement Omgeving, bevoegd voor bodembescherming.
53/2, §1, eerste en tweede zin | Voor alle monsternemingen die uitgevoerd worden in het kader van het besluit van de Vlaamse Regering van 24 oktober 2014 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van de steunregelingen van het gemeenschappelijk landbouwbeleid doet het erkende laboratorium, vermeld in artikel 6, 5°, c), een aanmelding bij de subentiteit van het Departement Omgeving, bevoegd voor bodembescherming. De aanmelding wordt gedaan via een webapplicatie.
53/2, §2, eerste lid | Het erkende laboratorium, vermeld in artikel 6, 5°, c), zorgt dat er een gps-datalogger gebruikt wordt bij de monsternemingen.
53/2, §2, tweede lid, eerste zin | Het gpx-bestand met de dataloggegevens wordt bezorgd aan de subentiteit van het Departement Omgeving, bevoegd voor bodembescherming, via een webapplicatie.
53/2, §3 | Het erkende laboratorium, vermeld in artikel 6, 5°, c), bewaart de resultaten van de kwaliteitscontrole als vermeld in het BOC gedurende ten minste vijf jaar en houdt deze ter beschikking van het departement en het referentielaboratorium van het Vlaamse Gewest.
53/2, §4 | Het erkende laboratorium, vermeld in artikel 6, 5°, c), bewaart het gpx-bestand met de dataloggegevens en het monsternameformulier die de monsternemer aanlevert, en het advies als vermeld in de Code van goede praktijk bodembescherming gedurende ten minste vijf jaar en houdt dat bestand, formulier en advies ter beschikking van het departement en het referentielaboratorium van het Vlaamse Gewest.
53/2, §5, eerste lid | Het erkende laboratorium, vermeld in artikel 6, 5°, c), organiseert een opleiding voor een monsternemer die geregistreerd wil worden. De onderdelen van de inhoud van de opleiding zijn opgenomen in bijlage 23, die bij dit besluit is gevoegd.
53/2, §5, tweede lid | Het erkende laboratorium reikt een bevoegdheidsverklaring uit aan een monsternemer nadat hij de opleiding gevolgd heeft en voldoet aan de eisen die het laboratorium vastgelegd heeft in de procedure voor de opleiding die in het kwaliteitssysteem van het erkende laboratorium opgenomen is.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (cited by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART 20. (vanaf 2026-04-01)
De volgende regelingen worden opgeheven:
1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;
2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;
3° het besluit van de Vlaamse Regering van 4 september 2009 betreffende de selectiecriteria en de vergoedings-, presentie- en reiskostenregeling van de leden van de Hoge Raad voor de Handhavingsuitvoering, gewijzigd bij het besluit van de Vlaamse Regering van 9 februari 2018;
4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;
5° het ministerieel besluit van 23 juli 2020 over het model tot aanvraag van een minnelijke schikking inzake ruimtelijke ordening;
6° het ministerieel besluit van 11 februari 2022 over het model tot aanvraagformulier en herstelattest inzake ruimtelijke ordening.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9821ac0879adc3b2676e99bd (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART 1. (vanaf 2026-04-01)
Dit besluit wordt aangehaald als: het Omgevingshandhavingsbesluit van 23 mei 2025.
```

### flemish-vlarel-2010 p-e00d196c29741582874d3a6e (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART. 85. (vanaf 2011-01-01)
Bijlage IV, V, VI en de regel met de woorden « artikel 1.3.3.1, 3° » en de woorden « De erkende milieudeskundige moet verder over een kwaliteitshandboek beschikken » van bijlage VII van hetzelfde besluit worden opgeheven.
De regels met de volgende woorden van bijlage IX van hetzelfde besluit worden opgeheven :
19, derde zin | De technicus is ertoe gehouden binnen de 14 kalenderdagen na datum van de beslissing tot intrekking van de erkenning het origineel van zijn erkenningsbewijs ervan aan de afdeling te bezorgen.
20, § 1 | Verplichtingen van een erkende technicus § 1. De erkende technicus verstrekt aan de afdeling of aan de toezichthoudende ambtenaar alle inlichtingen en documenten die gevraagd worden, en toont het materiaal dat hij gebruikt bij het uitvoeren van de keuring, de onderhoudsbeurt of de verwarmingsaudit.
20, § 2 | Verplichtingen van een erkende technicus § 2. De erkende technicus stelt de afdeling binnen een maand per aangetekend schrijven in kennis van elke wijziging in de gegevens die verband houden met zijn erkenning.
21, § 1, tweede zin | Het certificaat wordt opgemaakt volgens het model in bijlage V bij dit besluit.
27, § 1 | Verplichtingen van een erkend opleidingscentrum § 1. Het erkende opleidingscentrum meldt tijdens de erkenningsperiode zonder verwijl elke wijziging in de gegevens die tot de erkenning geleid hebben aan de afdeling.
27, § 2 | Verplichtingen van een erkend opleidingscentrum § 2. Het erkende opleidingscentrum licht de afdeling vooraf en tijdig in over de geplande lessen en examens.
27, § 3 | Verplichtingen van een erkend opleidingscentrum § 3. Het erkende opleidingscentrum deelt de afdeling al de inlichtingen mee en stelt aan de afdeling alle documenten ter beschikking waar ze om vraagt.
```

### flemish-vlarel-2010 p-83cc2f4d52fb3f634ae36861 (cited by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART. 86. (vanaf 2011-01-01)
Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-d952434149ff1c8eae488079 (context by lk-b841c6e5-9df9-4338-9b62-546eee4fa1ad)

```text
ART. 87. (vanaf 2011-01-01)
De volgende regelingen worden opgeheven :
1° het koninklijk besluit van 2 april 1974 houdende de voorwaarden en modaliteiten voor de erkenning van de laboratoria en lichamen die, in het kader van de bestrijding van de geluidshinder, belast zijn met het beproeven van en de controle op apparaten en inrichtingen, gewijzigd bij het koninklijk besluit van 15 april 1977 en de besluiten van de Vlaamse Regering van 12 december 2008 en 29 mei 2009;
2° het besluit van de Vlaamse Regering van 22 maart 1984 tot vaststelling van de voorwaarden voor de erkenning van laboratoria ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer, gewijzigd bij de besluiten van de Vlaamse Regering van 7 januari 1992, 29 juni 1994 en 29 mei 2009;
3° het besluit van de Vlaamse Regering van 23 maart 1989 houdende organisatie van de milieueffectbeoordeling van bepaalde categorieën van hinderlijke inrichtingen, gewijzigd bij de besluiten van de Vlaamse Regering van 27 april 1994, 25 januari 1995, 24 mei 1995, 4 februari 1997, 10 maart 1998, 23 april 2004, 10 december 2004, 7 maart 2008 en 4 december 2009;
4° het besluit van de Vlaamse Regering van 23 maart 1989 houdende bepaling voor het Vlaamse Gewest van de categorieën van werken en handelingen, andere dan hinderlijke inrichtingen, waarvoor een milieueffectrapport is vereist voor de volledigheid van de aanvraag om bouwvergunning, gewijzigd bij de besluiten van de Vlaamse Regering van 25 januari 1995, 4 februari 1997, 10 maart 1998, 10 december 2004, 7 maart 2008 en 4 december 2009;
5° het besluit van de Vlaamse Regering van 29 juni 1994 tot vaststelling van de voorwaarden voor de erkenning van laboratoria voor wateranalyse, gewijzigd bij de besluiten van de Vlaamse Regering van 23 april 2004 en 7 maart 2008.
```

### social-penal-code-2010 p-b9c7ba80daa455162db6f616 (context by lk-fd221473-003b-4b93-94df-b2f41cba2335)

```text
§ 2. Alle personen die toegang hebben tot de databank epv, het eDossier-platform of de Ginaa-databank
moeten de nodige maatregelen nemen om het vertrouwelijk karakter te garanderen van de persoonsgegevens
die opgenomen zijn in deze databanken en om te garanderen dat deze gegevens enkel gebruikt zullen worden
met het oog op de in de artikelen 100/6, derde lid, 100/11, tweede lid en 100/12/3, § 2, bedoelde doeleinden.
Iedere inbreuk op de in het eerste lid bedoelde geheimhoudingsplicht wordt bestraft overeenkomstig [2 artikel
352]2 van het Strafwetboek.]1
----------
(1)<W 2023-05-13/17, art. 32, 060; Inwerkingtreding : 22-06-2023>
(2)<W 2026-03-16/16, art. 20, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5/1. [1 - Bepalingen betreffende de bescherming van natuurlijke personen in verband met de
verwerking van persoonsgegevens in het sociaal strafrecht.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 59, 030; Inwerkingtreding : 10-09-2018>
Pagina 53 van 130 Copyright Belgisch S taatsblad 10-09-2026
Afdeling 1. [1 - Het recht op informatie bij de verzameling van persoonsgegevens en op mededeling van
persoonsgegevens.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 60, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-35cc91203df1c3730eb7aa5e (cited by lk-fd221473-003b-4b93-94df-b2f41cba2335)

```text
Art. 100/14.[2 Het recht op informatie bij de verzameling van persoonsgegevens]2
[1 § 1. In afwijking van de artikelen 13 en 14 van verordening (EU) 2016/679 van 27 april 2016 van het
Europees Parlement en de Raad betreffende de bescherming van natuurlijke personen in verband met de
verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van
richtlijn 95/46/EG (algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van
de sociale zekerheid te waarborgen, en voor zover artikel 14, § 5, d), in het specifieke geval niet kan worden
ingeroepen, kan het recht op informatie worden uitgesteld, beperkt of uitgesloten voor wat betreft verwerkingen
van persoonsgegevens waarvan hetzij de sociale inspectiediensten bedoeld in het Sociaal Strafwetboek en in het
koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal
Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende
bepalingen van het sociaal strafrecht, hetzij [2 de Directie van de administratieve geldboeten of de Directie van
het epv en het eDos-sier van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, hetzij
de Dienst administratieve geldboeten of de Directie eerlijke concurrentie van het Rijksinstituut voor sociale
verzekeringen der zelfstandigen, hetzij de inspectiedienst voor de controle van de sociale verzekeringsfondsen
voor zelfstandigen, hetzij de Dienst voor administratieve controle of de Dienst voor geneeskundige evaluatie en
controle van het Rijksinstituut voor ziekte- en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en
Opsporingsdienst de verwerkingsverantwoordelijke zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### social-penal-code-2010 p-b712e8e9e4a96f5b9cedcbad (cited by lk-fd221473-003b-4b93-94df-b2f41cba2335)

```text
bevoegde diensten, tot doel hebben.
Onverminderd de bewaring noodzakelijk voor de verwerking met het oog op archivering in het algemeen
belang, wetenschappelijk of historisch onderzoek of statistische doeleinden bedoeld in artikel 89 van verordening
(EU) 2016/679 van 27 april 2016 van het Europees Parlement en de Raad betreffende de bescherming van
natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van
die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming), worden de
persoonsgegevens die voortkomen uit de in het eerste lid bedoelde afwijking niet langer bewaard dan
noodzakelijk voor de doeleinden waarvoor zij worden verwerkt, met een maximale bewaartermijn die [2 vijf jaar]2
na de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen
die voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag
overschrijden. [2 Deze gegevens kunnen bewaard blijven na anonimisering of minstens pseudonimisering indien
anonimisering niet voldoet voor de beoogde finaliteit van statistische doelstellingen en wetenschappelijk of
historisch onderzoek. De gepseudonimiseerde gegevens kunnen slechts bewaard blijven zolang doeleinden van
wetenschappelijk of historisch onderzoek of statistiek daartoe nopen.]2
```

### social-penal-code-2010 p-c5b65155fefc4b90e60de39b (cited by lk-fd221473-003b-4b93-94df-b2f41cba2335)

```text
§ 2. Deze afwijkingen gelden gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een
controle of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door
de voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten, alsook gedurende
de periode waarin [2 de Directie van de administratieve geldboeten of de Directie van het epv en het eDos-sier
van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, de Dienst administratieve
geldboeten of de Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen,
de inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de stukken afkomstig van de
sociale inspectiediensten behandelt om de vervolgingen hieromtrent in te stellen.
Deze afwijkingen gelden voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het
onderzoek of de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van
personen dreigt te schenden.
De duur van de voorbereidende werkzaamheden, bedoeld in § 2, tweede lid, gedurende dewelke de artikelen 13
en 14 van de algemene verordening gegevensbescherming niet van toepassing zijn, mag niet meer bedragen
dan één jaar vanaf de ontvangst van een verzoek betreffende het meedelen van de te verstrekken informatie
met toepassing van deze artikelen 13 en 14.
De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op gegevens die los staan van het voorwerp van
het onderzoek dat of van de controle die de weigering of beperking van informatie rechtvaardigt.
```

### social-penal-code-2010 p-fba491291268853f372377d1 (cited by lk-fd221473-003b-4b93-94df-b2f41cba2335)

```text
§ 3. Bij ontvangst van een verzoek betreffende het meedelen van de te verstrekken informatie bedoeld in § 2,
derde lid, bevestigt de functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke de
ontvangst hiervan.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke informeert de betrokkene
schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere
weigering of beperking van informatie, alsook over de redenen voor deze weigering of beperking. Die informatie
over de weigering of beperking kan achterwege worden gelaten wanneer de verstrekking daarvan één van de
Pagina 54 van 130 Copyright Belgisch S taatsblad 10-09-2026
doelstellingen genoemd in § 1, tweede lid, zou ondermijnen. Afhankelijk van de complexiteit van de verzoeken en
van het aantal verzoeken kan die termijn indien nodig met nog eens twee maanden worden verlengd. De
verwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek in kennis van
deze verlenging en van de redenen van het uitstel.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over
de mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te
stellen.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of
juridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de
Gegevensbeschermingsautoriteit.
Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,
eerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de
```


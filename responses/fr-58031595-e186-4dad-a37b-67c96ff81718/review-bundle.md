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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 3fe631970ceb3694de80012ff46de9f9175202b7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 3fe631970ceb3694de80012ff46de9f9175202b7"
 }
]
```

## lk-8b071841-ed87-41e4-af5a-3763dbe36266

- inputSha256: `53f5e82477994506ae45743304b2fb5729924f5191214441baa03f3c6746d3ee`
- dependencyDigests: `{"lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe": "d499ce6efd89549c3ecab74ee42de4663285904de18a3084138cba9cc9c7e44d"}`
- passages: flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (context), flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (cited), flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (context), flemish-heritage-government-decree-2014/p-8d23b9ff0dd8a54073676546 (context), flemish-heritage-government-decree-2014/p-9bccc3917c0762e46b4b037d (cited), flemish-heritage-government-decree-2014/p-39eaaaddaf1b47f2618e7bf5 (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context), flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (context), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (cited), flemish-heritage-government-decree-2014/p-db8b6f8a68e5627f32f44734 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-682046e407e1f8f608cdd6b5 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-83379f8e934044aa1641b1f5 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-0d5919a7ad1286f7ec273ece (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-17be302ac540581b83139e66 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8b071841-ed87-41e4-af5a-3763dbe36266","kind":"obligation","title":"Flemish heritage government decree art. 11.2.37, first paragraph (version from 1 January 2023): the balance of a heritage premium via call can be paid only after the premium beneficiary has requested it and given the heritage agency a final report with the listed documents, an account itemised like the cost estimate and proof that the eligible works are fully paid","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"Het saldo van de erfgoedpremie kan, nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt, worden uitbetaald nadat hij het agentschap in het bezit heeft gesteld van:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"1° een eindverslag dat, als dat van toepassing is, de volgende documenten bevat:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"a) de werfverslagen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"b) het proces-verbaal van de oplevering, aangevuld met een evaluatief relaas van de wijze waarop de aannemers de werken of diensten hebben uitgevoerd;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"c) de resultaten of verslagen van onderzoeken, analyses en controles, uitgevoerd tijdens en na de werken;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"d) een vergelijkend fotografisch verslag;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"e) een opgave van de ontwerper(s), de hoofdaannemer en de onderaannemers met vermelding van de uitgevoerde werken of diensten en contactgegevens;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"f) de richtlijnen voor verder beheer en onderhoud met het oog op de opgelegde toestandsrapporten;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"g) de as-builtattesten, vermeld in artikel 4.2.9 van de Vlaamse Codex Ruimtelijke Ordening;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"h) een beknopte toelichting bij de uitgevoerde werken of diensten en de verwerkte materialen die niet in het premiedossier opgenomen waren;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"i) productfiches van de aangewende materialen die niet in het premiedossier vermeld waren;"},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"2° een afrekening, die volgens post gerelateerd is aan de kostenraming;"},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"3° betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de erfgoedpremie volledig betaald zijn."},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"4° als een aanvullende premie van 10%, als vermeld in artikel 11.2.12, § 1, werd toegekend, een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode tussen de aanvraag en de toekenning van de premie."},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"In de oproep kan de minister de nadere regels voor de inhoud van de in te dienen documenten bepalen."},{"id":"e16","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f31a7d404c83790e195858ed","versionId":"1456019","versionStart":"2023-01-01","quote":"Na controle van de ingediende stukken en de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie, in geval van akkoord, uitbetaald."},{"id":"e17","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9bccc3917c0762e46b4b037d","versionId":"1413752","versionStart":"2020-12-15","quote":"In de volgende gevallen wordt een premienemer geacht afstand te doen van de erfgoedpremie via oproep:"},{"id":"e18","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9bccc3917c0762e46b4b037d","versionId":"1413752","versionStart":"2020-12-15","quote":"2° hij heeft niet conform artikel 11.2.37 verzocht om de uitbetaling van het saldo van de erfgoedpremie binnen een termijn van een jaar, die ingaat op de dag na de laatste dag van de maximale uitvoeringstermijn vermeld in de oproep."},{"id":"e19","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;"},{"id":"e20","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-467b84663d4bffd011691638","versionId":"1542463","versionStart":"2026-04-15","quote":"Als andere overheidsbijdragen aangevraagd worden, voegt de premienemer bij het verzoek tot uitbetaling van het saldo van de erfgoedpremie of onderzoekspremie een volledig overzicht van die andere overheidsbijdragen. Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de premie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde kostprijs."},{"id":"e21","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-83379f8e934044aa1641b1f5","quote":"Afdeling 3. Wijzigingen van het besluit van de Vlaamse Regering van 2 juli 2021 over de oproepen in 2021 voor een erfgoedpremie in het kader van relance"},{"id":"e22","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-0d5919a7ad1286f7ec273ece","quote":"1° de zinsnede \"11.2.30 en 11.2.31\" wordt vervangen door de zinsnede \"11.2.30, 11.2.31 en 11.2.41, eerste lid, 2° \";"},{"id":"e23","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-0d5919a7ad1286f7ec273ece","quote":"\"7° de premienemer verzoekt op straffe van verval van de premie uiterlijk op 1 maart 2026 om de uitbetaling van het saldo van de erfgoedpremie.\"."},{"id":"e24","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"The premium beneficiary (premienemer): the client that commissions and pays for the works. The contractor and subcontractors are not the debtor of these documents but are the source of several of them.","evidenceIds":["e1","e7","e19"]},"action":{"text":"To have the balance paid, requests it in writing or through the designated digital platform and supplies the agency with (1°) a final report, (2°) an account related item by item to the cost estimate, (3°) proof that the works or services eligible for the premium are fully paid and, where it applies, (4°) an extract of the maintenance logbook.","evidenceIds":["e1","e2","e12","e13","e14"]},"conditions":[{"text":"The premium is a heritage premium via call (art. 11.2.41 ties the art. 11.2.37 request to that premium).","evidenceIds":["e1","e17","e18"]},{"text":"The final report contains, where applicable: (a) site reports; (b) the acceptance record with an evaluative account of how the contractors performed; (c) results or reports of studies, analyses and checks during and after the works; (d) a comparative photographic report; (e) a list of the designers, the main contractor and the subcontractors with the works or services done and contact details; (f) guidelines for further management and maintenance; (g) the as-built certificates of art. 4.2.9 of the Flemish Spatial Planning Code; (h) a short explanation of works and materials that were not in the premium dossier; (i) product sheets of materials that were not mentioned in the premium dossier.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},{"text":"The logbook extract (4°) is needed only if the additional 10% premium of art. 11.2.12, § 1 was granted.","evidenceIds":["e14"]},{"text":"If other public contributions are applied for, the beneficiary adds a full overview of them to the request for the balance. If all public contributions together exceed 100% of the total proven cost, the premium is reduced until they equal that cost (art. 11.1.2, second paragraph, version from 15 April 2026; the rule is recorded in lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe).","evidenceIds":["e20"]},{"text":"The minister may lay down further rules on the content of the documents in the call.","evidenceIds":["e15"]},{"text":"Payment follows only if the agency agrees after checking the documents and the works or services carried out.","evidenceIds":["e16"]}],"timing":[{"text":"The request for the balance is made within one year from the day after the last day of the maximum execution term stated in the call; otherwise the beneficiary is deemed to waive the premium (art. 11.2.41, first paragraph, 2°).","evidenceIds":["e17","e18"]},{"text":"2021 recovery calls (Flemish Government decree of 2 July 2021, art. 1, as amended by art. 84 of the decree of 2 September 2022): the beneficiary had to request payment of the balance at the latest on 1 March 2026, on pain of forfeiture of the premium. That date has passed.","evidenceIds":["e21","e22","e23"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 11.2.37 is quoted in Codex version 1456019 (from 1 January 2023) and art. 11.2.41 in version 1413752 (from 15 December 2020), both without an end date; no future versions are archived. Which version applies to premiums granted before 1 January 2023 was not determined. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Construction relevance: a contractor on such a project should expect the client to ask for site reports, the subcontractor list with contact details, product sheets and as-built certificates; whether the contractor must supply them depends on its contract, not on this article.","'Als dat van toepassing is' qualifies the documents inside the final report (1°, a to i). The text does not say who decides which of them apply.","The list names contact details of designers, contractors and subcontractors; the data-protection side was not examined.","The one-year limit can be extended once in exceptional circumstances on a reasoned request (art. 11.2.41, second paragraph); that rule and the maximum execution term are not recorded here. Individual calls were not read and may add requirements.","For multi-year premium agreements art. 11.4.14 refers to arts. 11.2.37 to 11.2.39 for fixing the final contribution, while art. 11.4.13 has its own list for the final dossier; how the two lists combine was not determined.","The standard procedure has its own, shorter list (art. 11.2.23; lk-c55228af-8353-42b3-85a0-8de8bf50d620). The advance is held in lk-807c8edb-c78c-4986-8277-95ddc27f9184 and the rule on incomplete requests in lk-bff94924-80ef-4605-b22d-4fc78d0d3c84.","The decree of 2 July 2021 on the 2021 recovery calls is not archived; that its art. 1 derogates from art. 11.2.41, first paragraph, 2° for those calls is read from the amending art. 84 only. Which version of art. 11.1.2 applies to premiums granted before 15 April 2026 was not determined.","LR5 improvement 2026-12-23: added the overview of other public contributions and the possible reduction (art. 11.1.2, second paragraph) and the separate final date for premiums under the 2021 recovery calls.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e20","e24"],"note":"Latest start among the parts this record states: Art. 11.1.2 of the heritage decree of 16 May 2014, on other public contributions. The payment rule itself, Art. 11.2.37, has its present version since 1 January 2023 and Art. 11.2.41 since 15 December 2020. Which version covers premiums granted earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked. The separate final date of 1 March 2026 for the 2021 recovery calls has passed."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-21d73a6b-c8be-4e5c-98bb-bf85807a78fe","evidenceIds":["e20"],"note":"Art. 11.1.2, second paragraph, stated in the target, adds a document to the request for the balance and can reduce the amount paid."}]}
```

## lk-9328a9bd-46f1-4732-b4bb-3ae1d906db59

- inputSha256: `f9341a5a85b2f68bd2e357f7c5790f0cc68b72efa7eb66b5febc0cd22f1283dc`
- dependencyDigests: `{"lk-2b1b9f42-439c-41db-a833-f971c3e329b2": "402d2160ff6f8645dbdc79ff2c11d44deb62814b68a4f9710341ae083940c3a5"}`
- passages: flemish-heritage-government-decree-2014/p-16a66fbf8fb65b92670da869 (context), flemish-heritage-government-decree-2014/p-6b22a87927cd505a937a3d86 (cited), flemish-heritage-government-decree-2014/p-29cd8e834dfc71c7e1a90ca3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9328a9bd-46f1-4732-b4bb-3ae1d906db59","kind":"deadline","title":"Flemish research premium (Government decree Article 11.3.15): a beneficiary who does not request payment within two years is deemed to waive the premium; one extension is possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6b22a87927cd505a937a3d86","versionId":"1413757","versionStart":"2020-12-15","quote":"Een premienemer wordt geacht afstand te doen van de onderzoekspremie als hij niet, overeenkomstig artikel 11.3.12, verzoekt om de uitbetaling ervan binnen twee jaar vanaf de dag die volgt op de kennisgeving van de beslissing waarmee het agentschap de uitvoering van voorafgaand onderzoek goedkeurt."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6b22a87927cd505a937a3d86","versionId":"1413757","versionStart":"2020-12-15","quote":"In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan de termijn, vermeld in het eerste lid, eenmalig verlengd worden. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap."}],"actor":{"text":"The beneficiary (premienemer) of a research premium.","evidenceIds":["e1"]},"action":{"text":"Is deemed to waive the research premium if they do not request its payment, in accordance with Article 11.3.12, within two years.","evidenceIds":["e1"]},"conditions":[{"text":"The agency has given notice of the decision by which it approves the carrying out of the prior research.","evidenceIds":["e1"]}],"exceptions":[{"text":"In exceptional circumstances and with the explicit consent of the agency, the two-year term can be extended once. The beneficiary sends the agency a reasoned request, in writing or through the designated digital platform, before the term has expired.","evidenceIds":["e2"]}],"timing":[{"text":"Within two years from the day after the notice of the decision by which the agency approves the carrying out of the prior research.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.3.15, version 1413757 (publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The term starts from the decision that approves the carrying out of the research, not from the later finding that the research was correctly carried out (Article 11.3.12, second paragraph). For a premium for a management plan the article names no starting point.","The article states no length for the extension and does not define exceptional circumstances.","How payment is requested is in lk-2b1b9f42-439c-41db-a833-f971c3e329b2.","Negative scenario: a request for extension sent after the two years have expired does not meet this article.","LR5 improvement 2026-12-23: split from lk-f9149052-00b4-425c-b648-9fc8858ee43c after the Opus review claude-20261223-fr5. This record states only the deemed waiver and its extension (Article 11.3.15); the starting point was made precise.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1","e2"],"note":"Start of the Codex Vlaanderen version of Art. 11.3.15 of the heritage decree of 16 May 2014. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f9149052-00b4-425c-b648-9fc8858ee43c","evidenceIds":["e1","e2"],"note":"Deemed waiver after two years; e1 and e2 repeat its e2 and e3."},{"type":"DEPENDS_ON","target":"lk-2b1b9f42-439c-41db-a833-f971c3e329b2","evidenceIds":["e1"],"note":"The payment request that prevents the waiver is the one of Article 11.3.12."}]}
```

## lk-997efe95-68dc-4667-8d2a-6208181c0ba1

- inputSha256: `316a5093f85768b82a3d3324951fa788684de31ca8ef18cec4d1ae254940aa29`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-1ed86bc489fcfbbe4bf57fa5 (cited), flemish-heritage-government-decree-2014/p-cb052cbe03d786e48850146d (cited), flemish-heritage-government-decree-2014/p-50ec3d7bdd948fc56bdb34e4 (context), flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (context), flemish-heritage-local-policy-amendment-2022-09-02/p-be397d9a2c7b83a769289244 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3da58d345204887cdccd5510 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-997efe95-68dc-4667-8d2a-6208181c0ba1","kind":"financial","title":"Premium for excessive excavation costs (Government decree Article 11.7.3): conditions on the excavation and on the beneficiary","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cb052cbe03d786e48850146d","versionId":"1456022","versionStart":"2023-01-01","quote":"Een premie voor buitensporige opgravingskosten kan worden toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cb052cbe03d786e48850146d","versionId":"1456022","versionStart":"2023-01-01","quote":"Om in aanmerking te komen voor een premie voor buitensporige opgravingskosten:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cb052cbe03d786e48850146d","versionId":"1456022","versionStart":"2023-01-01","quote":"1° moet de archeologische opgraving uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de omschrijving in de archeologienota of nota waarvan akte genomen is;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cb052cbe03d786e48850146d","versionId":"1456022","versionStart":"2023-01-01","quote":"2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"In de volgende gevallen wordt er geen premie voor buitensporige opgravingskosten toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"3° de opdrachtgever van het project behoort tot de vastgoedsector;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen."},{"id":"e10","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3da58d345204887cdccd5510","quote":"Als het archeologierapport vóór 1 januari 2023 werd bezorgd, wordt de aanvraag voor een premie voor buitensporige opgravingskosten vermeld in artikel 11.7.2 behandeld conform de regels die golden voorafgaand aan die datum."}],"actor":{"text":"Premium applicant for archaeological excavations within article 5.4.1 projects","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Can receive the premium only if both conditions are met: a compliant excavation, and no final finding of guilt under heritage legislation in the last ten years.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The archaeological excavation belongs to a project within the scope of Article 5.4.1 of the Heritage Decree.","evidenceIds":["e1"]},{"text":"The excavation was carried out in accordance with the Heritage Decree of 12 July 2013, the government decree and the description in the archaeology note or note of which formal notice was taken.","evidenceIds":["e2","e3"]},{"text":"In the last ten years the beneficiary was not found guilty, by a final judicial or administrative decision, of taking part in an infringement or offence under the heritage legislation listed in Article 11.7.3, 2°, or under the heritage legislation of a Member State of the European Union.","evidenceIds":["e2","e4"]}],"exceptions":[{"text":"No premium is granted in the four cases of Article 11.7.1: projects commissioned by listed public clients; projects commissioned by a utility company or network operator; projects whose client belongs to the real estate sector; and projects with an agreement to transfer a house or apartment to be built or under construction under which payments are due before completion. The full text is in lk-a39c280a-9e1e-4a53-9004-990d59220bd7.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"Transitional rule (Article 86 of the Flemish Government decree of 2 September 2022): if the archaeology report was delivered before 1 January 2023, the premium application is handled under the rules that applied before that date.","evidenceIds":["e10"]}],"limitations":["Draft reading of archived Article 11.7.3. (Codex version 1456022; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The earlier text is not archived here, so its content is UNKNOWN. Because the application term is 120 days from the filing of the archaeology report (Article 11.7.8, in lk-55a1460e-fd70-432a-a166-5d2dae8525c0), this transitional rule is now mainly historical.","The premium also depends on the available budget (Article 11.7.2). An accusation suspends commitment or payment, and a final finding of guilt ends the right to the premium (Article 11.7.10); this is not stated here as a rule.","Negative scenario: a developer in the real estate sector that meets both conditions of Article 11.7.3 still gets no premium.","LR5 improvement 2026-12-23: both conditions stated in full, and the exclusions of Article 11.7.1 and the transitional rule of Article 86 added (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e2","e5","e10"],"note":"Start of the Codex Vlaanderen version of Arts. 11.7.1 and 11.7.3 of the heritage decree of 16 May 2014. An earlier wording may have applied before. If the archaeology report was delivered before 1 January 2023, the earlier rules apply (Art. 86 of the Decree of 2 September 2022)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a1b10115-2fae-4c13-9457-a6d185faefee

- inputSha256: `a6cfba6dacac3cb90476d470e52eee2799646bab23413bb03419108d36f76e93`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-119ddcca6ba7ae1f2d2ebaf4 (context), flemish-heritage-government-decree-2014/p-4c3070287d6332dd4df57add (cited), flemish-heritage-government-decree-2014/p-49b4984aa0701d94703309c4 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-31655195145a0f4e0b2e61b2 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3cf81165dfd58070517cc72a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-government-decree-2014/p-6ead9b535dee7b476e253736 (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (cited), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1b10115-2fae-4c13-9457-a6d185faefee","kind":"deadline","title":"Recognised intermunicipal heritage service: report on the heritage policy plan by 30 April of the second and fifth year of the local policy cycle","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4c3070287d6332dd4df57add","versionId":"1455940","versionStart":"2026-01-01","quote":"De erkende intergemeentelijke onroerenderfgoeddienst rapporteert over de uitvoering van zijn onroerenderfgoedbeleidsplan uiterlijk op 30 april van het tweede en het vijfde jaar van de lokale beleidscyclus, behalve als de aanvraag tot erkenning het jaar voordien werd ingediend."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4c3070287d6332dd4df57add","versionId":"1455940","versionStart":"2026-01-01","quote":"Als de erkende intergemeentelijke onroerenderfgoeddienst een samenwerkingsovereenkomst als vermeld in artikel 10.1.1 heeft afgesloten, rapporteert de erkende intergemeentelijke onroerenderfgoeddienst, in afwijking van het eerste lid, conform de termijnen bepaald in die samenwerkingsovereenkomst."},{"id":"e3","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3cf81165dfd58070517cc72a","quote":"Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0e66d658ac1d467a329734f","versionId":"1497978","versionStart":"2025-01-01","quote":"13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;"},{"id":"e5","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;"}],"actor":{"text":"Recognized intermunicipal heritage service","evidenceIds":["e1","e2"]},"action":{"text":"Reports on the implementation of its heritage policy plan.","evidenceIds":["e1"]},"exceptions":[{"text":"No report is due under this rule if the application for recognition was filed in the previous year.","evidenceIds":["e1"]},{"text":"A service that concluded a cooperation agreement under Article 10.1.1 reports according to the terms in that agreement instead.","evidenceIds":["e2"]},{"text":"Transitional rule (Article 92 of the Flemish Government decree of 2 September 2022): until 1 January 2027, a recognised intermunicipal heritage service that was recognised before 1 January 2026, or that concluded a still running cooperation agreement before 1 January 2026, stays under the recognition and subsidy provisions that applied when it was recognised or when the agreement was concluded. This record does not state those earlier provisions.","evidenceIds":["e3"]}],"timing":[{"text":"By 30 April at the latest of the second and the fifth year of the local policy cycle.","evidenceIds":["e1"]},{"text":"The local policy cycle lasts six years. It is tied to the local term of office, starts in the second year after the local elections and ends at the end of the year after the next elections.","evidenceIds":["e4"]}],"limitations":["Draft reading of archived Article 3.3.9. (Codex version 1455940; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The earlier version of the recognition and subsidy provisions is not archived here, so its content is UNKNOWN. Article 92 does not say which moment counts for a service recognised before 2026 that concluded a new agreement in 2026; this is unresolved.","Article 3.3.9 stands in the section on the recognition of intermunicipal heritage services (Chapter 3, Section 3). It is therefore read as one of the recognition provisions that Article 92 keeps in their earlier version; Article 92 does not name it.","Negative scenario: if a service applied for recognition in 2026 and 2027 is the second year of the cycle, it has no report due under the first paragraph by 30 April 2027.","LR5 improvement 2026-12-23: transitional rule of Article 92 and the definition of the local policy cycle added, and the recognition exception reworded (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e5","e3"],"note":"Start of the present wording of Art. 3.3.9 of the heritage decree of 16 May 2014, changed by the Decree of 2 September 2022 with effect from 1 January 2026 (its Art. 94, a)). Transitional rule (Art. 92 of the same decree): until 1 January 2027 services recognised, or with a running agreement concluded, before 1 January 2026 stay under the earlier rules, so for them this rule does not apply from this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a39c280a-9e1e-4a53-9004-990d59220bd7

- inputSha256: `f084b663fcff946c4d6393da14efb104955d84e0fda22dc404b9ec41aab837e4`
- dependencyDigests: `{"lk-997efe95-68dc-4667-8d2a-6208181c0ba1": "316a5093f85768b82a3d3324951fa788684de31ca8ef18cec4d1ae254940aa29"}`
- passages: flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (context), flemish-heritage-government-decree-2014/p-1ed86bc489fcfbbe4bf57fa5 (cited), flemish-heritage-government-decree-2014/p-cb052cbe03d786e48850146d (context), flemish-heritage-local-policy-amendment-2022-09-02/p-be397d9a2c7b83a769289244 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3da58d345204887cdccd5510 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a39c280a-9e1e-4a53-9004-990d59220bd7","kind":"exception","title":"Premium for excessive excavation costs (Government decree Article 11.7.1): no premium for projects of listed public clients, utility or network operators or the real estate sector, or for certain sales before completion","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"In de volgende gevallen wordt er geen premie voor buitensporige opgravingskosten toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"3° de opdrachtgever van het project behoort tot de vastgoedsector;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ed86bc489fcfbbe4bf57fa5","versionId":"1456021","versionStart":"2023-01-01","quote":"4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen."},{"id":"e6","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3da58d345204887cdccd5510","quote":"Als het archeologierapport vóór 1 januari 2023 werd bezorgd, wordt de aanvraag voor een premie voor buitensporige opgravingskosten vermeld in artikel 11.7.2 behandeld conform de regels die golden voorafgaand aan die datum."}],"actor":{"text":"Applicant for excessive excavation cost premium","evidenceIds":["e1","e2","e3"]},"action":{"text":"Receives no premium if the project falls in one of the four excluded categories.","evidenceIds":["e1"]},"conditions":[{"text":"The archaeological excavation belongs to a project within the scope of Article 5.4.1 of the Heritage Decree of 12 July 2013.","evidenceIds":["e1"]},{"text":"Category 1: the project is commissioned by the Flemish government, the Belgian State, a federal institution, another federated entity, a province, an autonomous provincial company, a provincial externally autonomised agency, a municipality, an autonomous municipal company, an intermunicipal partnership, a public centre for social welfare (OCMW), a welfare association or a social housing company.","evidenceIds":["e1","e2"]},{"text":"Category 2: the project is commissioned by a utility company or by an operator of distribution grids, networks or infrastructure for public utilities.","evidenceIds":["e1","e3"]},{"text":"Category 3: the client of the project belongs to the real estate sector.","evidenceIds":["e1","e4"]},{"text":"Category 4: an agreement was concluded to transfer the ownership of a house or apartment to be built or under construction, the house or apartment is intended for housing or for professional purposes and housing, and the agreement obliges the buyer or client to make one or more payments before the building is completed.","evidenceIds":["e1","e5"]}],"exceptions":[{"text":"Transitional rule (Article 86 of the Flemish Government decree of 2 September 2022): if the archaeology report was delivered before 1 January 2023, the premium application is handled under the rules that applied before that date.","evidenceIds":["e6"]}],"limitations":["Draft reading of archived Article 11.7.1. (Codex version 1456021; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The decree does not define the \"real estate sector\" (\"vastgoedsector\"); whether a given construction company or developer belongs to it is not settled by this text. The four categories are alternatives, and the article gives no other exclusion.","The earlier text is not archived here, so its content is UNKNOWN. Because the application term is 120 days from the filing of the archaeology report (Article 11.7.8, in lk-55a1460e-fd70-432a-a166-5d2dae8525c0), this transitional rule is now mainly historical.","Negative scenario: a project that a private owner commissions for the owner's own use, without such a sale, is not excluded by this article.","LR5 improvement 2026-12-23: exclusions 3 and 4 and the transitional rule of Article 86 added, the public clients named in full, and the link to the conditions of Article 11.7.3 made (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e6"],"note":"Start of the Codex Vlaanderen version of Art. 11.7.1 of the heritage decree of 16 May 2014. An earlier wording may have applied before. If the archaeology report was delivered before 1 January 2023, the earlier rules apply (Art. 86 of the Decree of 2 September 2022)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"EXCEPTION_TO","target":"lk-997efe95-68dc-4667-8d2a-6208181c0ba1","evidenceIds":["e1"],"note":"Refuses the premium in four cases, even if the conditions of Article 11.7.3 are met."}]}
```

## lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a

- inputSha256: `7ff00785054a15005adf9778d81e38b0c3eb94eec1d28a8526e16411f6800ff7`
- dependencyDigests: `{"lk-0658a512-647b-4368-87f5-accc26d837b7": "57fc47b73a6f9d4709d70a48801233c083f1ff3854f096683c3e174371a02791"}`
- passages: flemish-heritage-government-decree-2014/p-b8fa338279a7a83515644b12 (cited), flemish-heritage-government-decree-2014/p-e400b4feb485097dc06fd806 (cited), flemish-heritage-government-decree-2014/p-00f9810c74fc1742a3ef2d40 (context), flemish-heritage-government-decree-2014/p-be734c063d02f2506550a9ae (context), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a","kind":"financial","title":"Special heritage project subsidy (article 10.3.19, exceptional, unforeseen or urgent projects): only for costs that no other public body finances, and reduced until joint public funding equals 100% of the proven project costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e400b4feb485097dc06fd806","versionId":"1542462","versionStart":"2026-04-15","quote":"De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e400b4feb485097dc06fd806","versionId":"1542462","versionStart":"2026-04-15","quote":"De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b8fa338279a7a83515644b12","versionId":"1542462","versionStart":"2026-04-15","quote":"§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."},{"id":"e4","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"The minister responsible for immovable heritage, who grants a project subsidy under article 10.3.19. The article uses the passive for the reduction and names no body for it.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Grants the project subsidy only for the part of the project costs that is not and will not be financed by a Flemish authority other than the heritage agency, or by another national or international public-law body. Where applicable, the subsidy is reduced until the joint public contribution equals 100% of the total proven project costs.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The subsidy is the project subsidy of article 10.3.19, which the minister may grant on their own initiative and within the budget credits to projects of an exceptional, unforeseen or urgent nature that fit the policy goals of the heritage policy note.","evidenceIds":["e3"]}],"quantities":[{"text":"Limit of the joint public contribution: 100% of the total proven project costs.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.3.19, § 2, third paragraph (version 1542462, publisher start 2026-04-15, no end date). The publisher dates are not a verified effective period.","Article 10.3.19 was added by article 16 of the decree of 3 April 2026, in force since 15 April 2026. The ordinary project subsidy after a call has its own rules in articles 10.3.1 to 10.3.13.","The limit and the reduction are kept in one record because the reduction only enforces the same limit on joint public funding. The article does not say when or by whom the reduction is decided, and does not say how it combines with the minimum rate of 60%.","Negative scenario: financing by a private sponsor is not financing by a public body under this paragraph.","LR5 improvement 2026-12-23: split from lk-1d084f8d-0c1c-401b-9422-ae404da07d51 after the Opus review claude-20261223-fr4. This record states only the limit on joint public funding (article 10.3.19, § 2, third paragraph).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e1","e2","e3","e4"],"note":"Start of Art. 10.3.19 of the heritage decree of 16 May 2014, in force on 15 April 2026 (Art. 32 of the Decree of 3 April 2026). Art. 16 of that decree added the article, so there was no earlier version."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-1d084f8d-0c1c-401b-9422-ae404da07d51","evidenceIds":["e1","e2"],"note":"One-rule successor: the limit on joint public funding; e1 and e2 repeat its e2 and e3."},{"type":"EXCEPTION_TO","target":"lk-0658a512-647b-4368-87f5-accc26d837b7","evidenceIds":["e1","e2"],"note":"Limits the subsidy when other public bodies finance part of the project costs."}]}
```

## lk-a6010b72-2277-4e65-a5e6-b5186ace6219

- inputSha256: `64071262de9422114f0630034c881f554efb1c1ac938967e2b55928d717822e7`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-36d769862251ffbb050f7b50 (context), flemish-heritage-government-decree-2014/p-44b62fc537ca20622ba62e10 (cited), flemish-heritage-government-decree-2014/p-98c6f44056d44dea4cedb7bf (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6010b72-2277-4e65-a5e6-b5186ace6219","kind":"deadline","title":"Heritage project subsidy after a call (article 10.3.7): the application dossier is filed before the filing term in the call has expired","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-44b62fc537ca20622ba62e10","versionId":"1542448","versionStart":"2026-04-15","quote":"Uiterlijk vóór de indieningstermijn in de projectoproep is verstreken, dient de aanvrager schriftelijk of via het daarvoor voorziene digitale platform een aanvraagdossier in bij het agentschap."},{"id":"e2","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e3","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-44b62fc537ca20622ba62e10","versionId":"1542448","versionStart":"2026-04-15","quote":"Het aanvraagdossier bevat al de volgende elementen:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-44b62fc537ca20622ba62e10","versionId":"1542448","versionStart":"2026-04-15","quote":"Als de aanvrager nalaat de ontbrekende gegevens of documenten in te dienen binnen de termijn vermeld in het verzoek tot aanvulling, vermeld in het derde lid of niet voldoet aan de deelnemingsvoorwaarden, wordt de aanvraag onontvankelijk verklaard"}],"actor":{"text":"Project subsidy applicant","evidenceIds":["e1"]},"action":{"text":"Files an application dossier with all the elements of Article 10.3.7, second paragraph, with the agency, in writing or through the designated digital platform.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The project call was launched on or after 15 April 2026.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Transitional rule (Article 30 of the Flemish Government decree of 3 April 2026): a call launched before 15 April 2026 follows the rules that applied before that date.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Before the filing term stated in the project call has expired.","evidenceIds":["e1"]},{"text":"If the applicant does not supply missing data or documents within the term in the request to complete the file, or does not meet the participation conditions, the application is declared inadmissible.","evidenceIds":["e5"]}],"limitations":["Draft reading of archived Article 10.3.7. (Codex version 1542448; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The text of Article 10.3.7 in force before 15 April 2026 is not archived, so the rule for calls launched before that date is UNKNOWN.","The required elements are a signed application form, a description of the project, a motivation, a plan of approach and a financial plan, each with the details listed in the second paragraph. The call sets the filing term; this article gives no fixed date.","Negative scenario: a special project subsidy on the initiative of the minister (Article 10.3.19) has no call and no filing term under this article.","LR5 improvement 2026-12-23: transitional rule of Article 30, the required content and the inadmissibility added (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e1","e3","e2"],"note":"Start of Art. 10.3.7 of the heritage decree of 16 May 2014 in the wording of the Decree of 3 April 2026, in force on 15 April 2026 (its Art. 32). Calls launched before that date keep the earlier rules (its Art. 30). An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb

- inputSha256: `0446c820acad733afac6737f4b415a96cb38ff65b5a66584aa710ea271d42c15`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-74b10038dce24cfd9db04557 (context), flemish-heritage-government-decree-2014/p-798bdbf3d81c48168e9818bb (cited), flemish-heritage-government-decree-2014/p-703e5af54f6932e46926809c (context), flemish-heritage-local-policy-amendment-2022-09-02/p-31655195145a0f4e0b2e61b2 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3cf81165dfd58070517cc72a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-f0e19be061680559dd408790 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-b44c23cdf510e2307dde0886 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-f8829b57b2e8fdae18d88b65 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb","kind":"deadline","title":"Intermunicipal heritage cooperation signature","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798bdbf3d81c48168e9818bb","versionId":"1455984","versionStart":"2026-01-01","quote":"Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende intergemeentelijke onroerenderfgoeddienst waaraan de subsidie is toegekend een samenwerkingsovereenkomst."},{"id":"e2","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3cf81165dfd58070517cc72a","quote":"Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst."},{"id":"e3","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-b44c23cdf510e2307dde0886","quote":"in het eerste lid wordt de datum \"15 oktober\" vervangen door de datum \"1 november\""},{"id":"e4","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;"}],"actor":{"text":"The heritage agency and the recognised intermunicipal heritage service to which the subsidy has been granted","evidenceIds":["e1"]},"action":{"text":"Sign a cooperation agreement.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy application of the service was approved and the subsidy was granted to it.","evidenceIds":["e1"]}],"exceptions":[{"text":"Transitional rule (Article 92 of the Flemish Government decree of 2 September 2022): until 1 January 2027, a recognised intermunicipal heritage service that was recognised before 1 January 2026, or that concluded a still running cooperation agreement before 1 January 2026, stays under the recognition and subsidy provisions that applied when it was recognised or when the agreement was concluded. The date that 1 November replaced in this article was 15 October.","evidenceIds":["e2","e3"]}],"timing":[{"text":"By 1 November at the latest of the year in which the subsidy application was approved. This date applies from 1 January 2026.","evidenceIds":["e1","e3","e4"]}],"limitations":["Draft reading of archived Article 10.1.9. (Codex version 1455984; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The earlier version of the recognition and subsidy provisions is not archived here, so its content is UNKNOWN beyond the replaced date of 15 October. Whether 15 October already applied to a service whose recognition or agreement dates from before the amendment of 14 December 2018 is not established.","Article 92 does not say which moment counts for a service recognised before 2026 that concluded a new agreement in 2026; this is unresolved. The minimum contents of the agreement (Article 10.1.9, second paragraph) are not stated in this record.","Negative scenario: a service recognised before 1 January 2026 cannot rely on 1 November as the signature date during the transitional period on the basis of this record.","LR5 improvement 2026-12-23: transitional rule, replaced date, start of the new date and the granted subsidy as a condition added (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e4","e3","e2"],"note":"Start of the present wording of Art. 10.1.9 of the heritage decree of 16 May 2014, changed by the Decree of 2 September 2022 with effect from 1 January 2026 (its Art. 94, a)). Transitional rule (Art. 92 of the same decree): until 1 January 2027 services recognised, or with a running agreement concluded, before 1 January 2026 stay under the earlier rules, so for them this rule does not apply from this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d76bd5d6-b22a-456b-a46f-b7de8f372739

- inputSha256: `b951658f7a91a18d1e76c6e0029d4e62f63578ca74623c5468fcb7c38866ca1a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-07165031a254463291158cde (context), flemish-heritage-government-decree-2014/p-8ea9f458f1f09c736dcf97b5 (cited), flemish-heritage-government-decree-2014/p-3078ae4cf23f00e2a7b9c3b8 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d76bd5d6-b22a-456b-a46f-b7de8f372739","kind":"obligation","title":"Heritage project call: Finance Inspectorate advice before the decision to launch a call","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8ea9f458f1f09c736dcf97b5","versionId":"1542456","versionStart":"2026-04-15","quote":"Voor de projectsubsidies vermeld in artikel 10.3.2 van dit besluit gelden de volgende regels over voorafgaande controle als vermeld in artikel 71, §3, van het Besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8ea9f458f1f09c736dcf97b5","versionId":"1542456","versionStart":"2026-04-15","quote":"1° voor de beslissing tot lancering van een projectoproep vermeld in artikel 10.3.6 is het voorafgaande advies van Inspectie van Financiën vereist;"},{"id":"e3","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e4","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"The minister responsible for immovable heritage, who launches the call","evidenceIds":["e1","e2"]},"action":{"text":"Must have the prior advice of the Finance Inspectorate before the decision to launch a project call, whatever the amount.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The call is a project call for a project subsidy under article 10.3.2.","evidenceIds":["e1","e2"]},{"text":"The call is launched on or after 15 April 2026. A call launched before that date follows the rules that applied before it.","evidenceIds":["e3","e4"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.3.10/1, 1° (version 1542456, publisher start 2026-04-15, no end date). The publisher dates are not a verified effective period.","The text does not name who asks for the advice, and does not state the effect of a negative or missing advice. Article 71, § 3, of the government decree Vlaamse Codex Overheidsfinanciën of 17 May 2019 is not archived. The general prior-control rules it contains are UNKNOWN here. The text of these articles in force before 15 April 2026 is not archived, so the rule for calls launched before that date is UNKNOWN.","LR5 improvement 2026-12-23: split from the compound record lk-0b160003-a110-4e16-8016-00000000d995, which the Opus review claude-20261223-rv16a found to join separately amendable rules. This record states only the advice before the launch of a call (article 10.3.10/1, 1°). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e2","e4","e3"],"note":"Start of Art. 10.3.10/1 of the heritage decree of 16 May 2014 in the wording of the Decree of 3 April 2026, in force on 15 April 2026 (its Art. 32). Calls launched before that date keep the earlier rules (its Art. 30). An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000d995","evidenceIds":["e1","e2"],"note":"One-rule successor: the advice before the launch of a call (article 10.3.10/1, 1°)."}]}
```

## lk-e6478aad-e570-43d9-933f-c5af3f683152

- inputSha256: `8f79d15f394e963847594f9ca7b6bfcf6ca80a6b121113b6c2f30203a6961712`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9cf4d27a0f8726370bccb463 (context), flemish-heritage-government-decree-2014/p-529aad8212086a9a778037f1 (cited), flemish-heritage-government-decree-2014/p-80513826d57eb928397caffd (cited), flemish-heritage-government-decree-2014/p-d9c2c16004c48336cd251d0d (context), flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (cited), flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context), flemish-heritage-government-decree-2014/p-f4a8fd9f820797d657e666aa (cited), flemish-heritage-government-decree-2014/p-1215e3a1308454601fa32964 (context), flemish-heritage-government-decree-2014/p-2177b6017a1ad215767bc56c (context), flemish-heritage-government-decree-2014/p-32fd83054b57e561b74ae892 (cited), flemish-heritage-government-decree-2014/p-2a3cdafc49a635ea3b7de903 (context), flemish-heritage-government-decree-2014/p-87004910a82fcf2a1e863270 (context), flemish-heritage-government-decree-2014/p-b9ff0c2fda25ee176a8890ea (cited), flemish-heritage-government-decree-2014/p-da82019de8efe7b13f5c36e0 (context), flemish-heritage-government-decree-2014/p-8a7a49bdc140e03c56767424 (context), flemish-heritage-government-decree-2014/p-d77919e2dd92b0c4e63bd22f (cited), flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (context), flemish-heritage-government-decree-2014/p-642c44062755c9113d630f8b (cited), flemish-heritage-government-decree-2014/p-7325e8e5d016e5634481ffb2 (cited), flemish-heritage-government-decree-2014/p-01d03c028596980b0e05e7b0 (cited), flemish-heritage-government-decree-2014/p-24554707c56825446098b599 (cited), flemish-heritage-government-decree-2014/p-c365593bfe7aae58948ea4f0 (context), flemish-heritage-government-decree-2014/p-fedab75a910afb93fca6aec5 (context), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context), flemish-heritage-decree-2013/p-c5908b76ff9c36840f2f3371 (cited), flemish-heritage-decree-2013/p-940f1cd9c5643c81d8c38e83 (context), flemish-heritage-government-decree-2014/p-ceb0692427a7f212f24e3c8b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6478aad-e570-43d9-933f-c5af3f683152","kind":"financial","title":"Flemish heritage premium via call (Government decree Articles 11.2.5, 2°, and 11.2.27, calculation rule): calculated on the actual accepted cost estimate, excluding VAT, with the premium percentages of subsection 5, unless the call sets other percentages (Decree Article 10.2.2: at least 40% of the cost) or the works are done with training centres or institutions for job seekers (Article 11.2.8)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-529aad8212086a9a778037f1","versionId":"1413718","versionStart":"2020-12-15","quote":"de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3641d4eee29f1692eb6fa4f5","versionId":"1456018","versionStart":"2022-09-15","quote":"De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f4a8fd9f820797d657e666aa","versionId":"1553531","versionStart":"2026-12-03","quote":"2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f4a8fd9f820797d657e666aa","versionId":"1553531","versionStart":"2026-12-03","quote":"c) het minimumbedrag van de aanvaardbare kostenraming en, in voorkomend geval, het maximumbedrag van de aanvaardbare kostenraming;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-32fd83054b57e561b74ae892","versionId":"1413734","versionStart":"2020-12-15","quote":"4° de aanvaardbare kostenraming is gelijk aan of hoger dan het minimumbedrag bepaald in de oproep."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b9ff0c2fda25ee176a8890ea","versionId":"1255606","versionStart":"2015-01-01","quote":"De erfgoedpremie bedraagt 40 % van de aanvaarde kostenraming, exclusief btw."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d77919e2dd92b0c4e63bd22f","versionId":"1497983","versionStart":"2025-01-01","quote":"Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-7325e8e5d016e5634481ffb2","versionId":"1413709","versionStart":"2020-12-15","quote":"§ 1. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-01d03c028596980b0e05e7b0","versionId":"1413709","versionStart":"2020-12-15","quote":"§ 2. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-24554707c56825446098b599","versionId":"1413709","versionStart":"2020-12-15","quote":"§ 3. Een premie van 20% van de aanvaarde kostenraming, exclusief btw, wordt toegekend"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-642c44062755c9113d630f8b","versionId":"1413708","versionStart":"2020-12-15","quote":"Een premienemer kan voor werken of diensten waarvoor een erfgoedpremie wordt aangevraagd een beroep doen op gespecialiseerde opleidingscentra of instellingen die zorgen voor de opleiding of tewerkstelling van werkzoekenden."},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-642c44062755c9113d630f8b","versionId":"1413708","versionStart":"2020-12-15","quote":"De erfgoedpremie wordt in dat geval bepaald op basis van de bedragen vermeld in de door de minister vastgestelde lijst met forfaitaire werkzaamheden, of wordt berekend op basis van de aankoopprijs van materialen of de huurprijs van toestellen en stellingen."},{"id":"e13","sourceId":"flemish-heritage-decree-2013","passageId":"p-c5908b76ff9c36840f2f3371","versionId":"1349506","versionStart":"2019-01-01","quote":"De premies van het Vlaamse Gewest bedragen minstens 40% van de kostprijs van de voor financiële ondersteuning in aanmerking komende beheersmaatregelen, werkzaamheden of diensten aan of in beschermde goederen en erfgoedlandschappen."},{"id":"e14","sourceId":"flemish-heritage-decree-2013","passageId":"p-c5908b76ff9c36840f2f3371","versionId":"1349506","versionStart":"2019-01-01","quote":"De Vlaamse Regering bepaalt de nadere regels hiervoor en bepaalt de gevallen waarin een verhoogd premiepercentage of een aanvullende premie kan toegekend worden."},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-80513826d57eb928397caffd","versionId":"1413719","versionStart":"2020-12-15","quote":"De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming."}],"actor":{"text":"The authority that calculates the heritage premium via call. The articles use the passive and name no calculating body for the first calculation.","evidenceIds":["e1","e2"]},"action":{"text":"Calculates the premium on the actual accepted cost estimate (\"aanvaardbare kostenraming\", acceptable cost estimate, in Article 11.2.27), with the premium percentages of subsection 5. Those percentages apply to the accepted cost estimate excluding VAT.","evidenceIds":["e1","e2","e6","e7","e8","e9","e10","e15"]},"conditions":[{"text":"The premium is a heritage premium via call.","evidenceIds":["e1","e2"]},{"text":"The acceptable cost estimate is equal to or higher than the minimum amount set in the call. Where applicable, the call also sets a maximum amount for it.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The call can set premium percentages that differ from subsection 5. The Immovable Heritage Decree limits this: premiums of the Flemish Region are at least 40% of the cost (\"kostprijs\") of the management measures, works or services that are eligible for financial support (Article 10.2.2, first paragraph).","evidenceIds":["e3","e13"]},{"text":"If the beneficiary uses specialised training centres or institutions that provide training or employment for job seekers, for the works or services, the heritage premium is determined on the basis of the amounts in the minister's list of flat-rate works, or calculated on the basis of the purchase price of materials or the rental price of equipment and scaffolding (Article 11.2.8).","evidenceIds":["e11","e12"]}],"quantities":[{"text":"Base of the percentages of subsection 5: the accepted cost estimate, excluding VAT. This is stated for the ordinary premium (40%), the increased premium (60%), the two additional premiums of 10% and the premium of 20% for opening up open heritage.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"Minimum in the Immovable Heritage Decree: at least 40% of the cost of the eligible management measures, works or services. The Flemish Government can lay down detailed rules and the cases of an increased percentage or an additional premium.","evidenceIds":["e13","e14"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.2.5, version 1413718 (publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Read in the archived Codex Vlaanderen consolidation: Article 11.2.27, version 1456018 (publisher start 2022-09-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Read in the archived Codex Vlaanderen consolidation: Article 11.2.27/2, version 1553531 (publisher start 2026-12-03, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Articles 11.2.27/3 (version 1413734), 11.2.9 (version 1255606), 11.2.10 (version 1497983) and 11.2.12 (version 1413709) were read in the same consolidation. The conditions for each percentage are not stated here; those of the 60% premium are in lk-78b5b661-649e-4ff0-a0ba-2ee068a1ef71.","Read in the archived Codex Vlaanderen consolidation of the Immovable Heritage Decree of 12 July 2013: Article 10.2.2, version 1349506 (publisher start 2019-01-01, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Article 10.2.2 of the Decree makes no exception for a premium via call, and Article 11.2.27/2 does not mention the 40% minimum. The Decree measures it on the cost (\"kostprijs\"), not on the accepted cost estimate excluding VAT. The texts do not settle whether that cost includes VAT, or how the minimum works with a maximum amount set in the call, with a cost above the estimate or with the bases of Article 11.2.8. The consequence of a call percentage below the minimum is UNKNOWN.","The calculation rule of Article 11.2.27 is cited without a paragraph number. Article 71 of the Flemish Government decree of 2 September 2022 (p-f194f58342c6316a88d3aed0) calls the next paragraph, on energy-saving measures and works imposed by other rules, the third paragraph. In that count the calculation rule is the second paragraph. The line breaks of the Codex text could suggest another number.","Read in the archived Codex Vlaanderen consolidation: Article 11.2.8, version 1413708 (publisher start 2020-12-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Article 11.2.8 speaks of a heritage premium in general and stands in subsection 4, on the amount on which the heritage premium is calculated. Neither Article 11.2.8 nor Article 11.2.27 says expressly how the two relate for a premium via call. The exception is read here as applying to a call because no provision read here excludes it.","The minister's list of flat-rate works (defined in Article 2, 10°, p-6ead9b535dee7b476e253736) is not archived; its amounts are UNKNOWN. Article 11.2.8 does not say when the list and when the purchase or rental price is used, whether those amounts include VAT, which premium percentage applies to them, or how the premium is calculated if only part of the works is done with such a centre or institution.","The Flemish Government decree that gave Article 11.2.27/2 its version with publisher start 3 December 2026 is not archived. Its transitional rules, and the earlier text for calls launched before that date, are UNKNOWN.","If a call sets its own percentages, whether they apply to an amount with or without VAT depends on the call.","Article 11.2.27/2 only says that the call states a maximum for the acceptable cost estimate where applicable; it does not say what happens to an estimate above it.","Article 11.2.5 speaks of the accepted (\"aanvaarde\") and Article 11.2.27 of the acceptable (\"aanvaardbare\") cost estimate. They are read here as the same base. The general rule of Article 11.2.7, first paragraph, first sentence (version 1413719, publisher start 2020-12-15) also uses the accepted estimate, but no provision says expressly that the two terms are the same.","The standard-procedure maximum is in lk-f523c730-4a8b-4d0a-b82d-b6f01cf85d0f and does not apply to a call. Which works count is in lk-a00997ff-28e0-4cff-b644-b4ecff1ecf10 and Article 11.2.1.","The premium can be adjusted when the works are awarded for less than the approved cost estimate: see lk-43ecb145-1b1b-447f-9643-c0bf252631c8 (Article 11.2.35).","How the percentages combine is only partly stated. Article 11.2.12 calls the two premiums of 10% additional, but calls the 20% only a premium, for works that open up open heritage. It does not say whether the 20% comes on top of the 40% or 60% for the same works, and subsection 5 sets no maximum for the total percentage.","Budget: the call also states the total budget and how it is divided among the selected projects (Article 11.2.27/2, second paragraph, 2° and 3°), and premiums are granted only within the available budget (Decree Article 10.2.1, p-1fa3d34a6c0cf57977360e8d; Government decree Article 11.2.1, p-13178f1dc933d56b5c16d326). Whether that division can lower the calculated amount depends on the call and is not settled by the text.","Flat-rate works outside Article 11.2.8: the cost estimate in the premium file for a call can also refer to the minister's list of flat-rate works (Article 11.2.28, second paragraph, 5°, p-0ac0c9d5859e2ebfe4c8210b), and works on that list are eligible at the amounts in it (Article 2, 10°). The list can therefore also determine the cost estimate itself.","Out of scope, rules on other public money: the reduction of the premium when all public contributions together exceed 100% of the demonstrated cost is in lk-fe8546b7-f787-439d-8ec8-772d3e421692; the ban on combining listed premiums, subsidies and tax benefits for the same work or service is in lk-35d9dac0-a78b-4b38-964f-68ee93314674; the ban on combining them with a management payment is in lk-145306cb-57a9-4b86-91df-048c49515639. Aid to undertakings must also meet the conditions of the EU regulations named in Decree Article 10.4.1 (second paragraph, p-a8ef7ed8149c8ad43df4fe99); whether those lower the amount was not read.","Out of scope, later changes of the percentage: on a change of beneficiary no higher percentage can be granted, and an increased premium is lowered if the new beneficiary does not meet its conditions (Article 11.2.15, last paragraph, p-3666e905fdaa5f47c6426334). If the conditions for open heritage are not met, the difference between the increased and the ordinary premium is settled in the final account (Article 11.2.11, § 3, p-86a085268bce9be2faa47954).","Out of scope, payment: the total paid cannot exceed the final premium amount that was notified, so extra works are for the beneficiary (Article 11.2.38, p-bdf9a33f4a7128579a1a079a). Only works or services that were actually carried out properly, in line with the decision, and approved by the agency count for payment (Article 11.2.39, p-8d23b9ff0dd8a54073676546). Overpaid amounts are repaid (Article 11.2.40, p-45a6e3490f768287bf44e22b). A beneficiary who departs from the conditions of chapter 11 loses the premium for the contested part (Article 11.6.1, p-880a1d3582c2978ea9d71779).","Out of scope, eligibility: which beneficiaries, property and works can get a premium at all, for example Articles 11.1.1, 11.2.1 to 11.2.3 and 11.2.27 and Article 6.4.5 of the Decree. This record assumes that the premium is granted. The one-application and EUR 500,000 limits of Article 11.2.14 apply to the standard procedure only (lk-4ee68fb6-1d3a-42f8-b9e6-77b90ec31a60).","Out of scope, other schemes: Article 11.4.7 (p-8b57fbc51dc9ede74e036a45) applies the calculation rules of the premium via call to multi-year premium agreements, where the agreement can set a maximum calculation base for a yearly phase. A separate Flemish Government decree of 2 July 2021 governs the 2021 recovery calls; it is known here only through Article 84 of the decree of 2 September 2022 and is not archived, so whether it changes the calculation for those calls is UNKNOWN.","Negative scenario: the percentages of subsection 5 may not be used without reading the call, because the call can set other percentages. An estimate including VAT is not the base for the percentages of subsection 5. If such a centre or institution is used, the accepted cost estimate may not simply be taken as the base (Article 11.2.8). A call percentage may not be taken as valid without checking the 40% minimum of Article 10.2.2 of the Decree.","LR5 improvement 2026-12-23: split from lk-75f18a62-d87d-4513-937d-243bfb16e78b after the Opus review claude-20261223-fr5. This record states only the calculation base and the percentages; the VAT basis was added.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-fr12, the exception of Article 11.2.8 (training centres and institutions for job seekers) was added, with its open points.","LR5 improvement 2026-12-24: after the Opus review claude-20261223-fr14, the 40% minimum of Article 10.2.2 of the Decree was added, the paragraph number was removed from the title, and the other provisions that can change the amount were checked in chapter 10 of the Decree and chapter 11 of the Government decree and named or linked as out of scope.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e3","e4"],"note":"Latest start among the parts this record states: Art. 11.2.27/2 of the heritage decree of 16 May 2014 (what a call contains, including other percentages). The calculation rule itself, Art. 11.2.27, has its present version since 15 September 2022 and the 60% premium in Art. 11.2.10 since 1 January 2025. The decree behind the version of 3 December 2026 is not archived, so its transitional rules are not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-75f18a62-d87d-4513-937d-243bfb16e78b","evidenceIds":["e1","e2"],"note":"Calculation rule of the compound record; e1 to e4 repeat its e1 to e4."}]}
```

## lk-e7db6b21-085d-41ea-b00b-a64df6aee25e

- inputSha256: `3e93ba2f656b3b9e9971df0d4a573b982760509cc9311c70e06df8d379cede63`
- dependencyDigests: `{"lk-4d2100e8-60c7-4523-bcc6-5d3770c80f83": "462cef75f3e7fe1b3387e178d04c38532e03be81939fd1cadfeb0310d7dc998e"}`
- passages: flemish-heritage-government-decree-2014/p-93af13f9cfe0bdeea42077d5 (context), flemish-heritage-government-decree-2014/p-74b10038dce24cfd9db04557 (cited), flemish-heritage-government-decree-2014/p-798bdbf3d81c48168e9818bb (context), flemish-heritage-local-policy-amendment-2022-09-02/p-31655195145a0f4e0b2e61b2 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3cf81165dfd58070517cc72a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e7db6b21-085d-41ea-b00b-a64df6aee25e","kind":"obligation","title":"Flemish intermunicipal heritage service subsidy (Government decree Article 10.1.8, second paragraph): the heritage agency informs the recognised service in writing of the decision of the minister","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-74b10038dce24cfd9db04557","versionId":"1455983","versionStart":"2026-01-01","quote":"Het agentschap brengt de erkende intergemeentelijke onroerenderfgoeddienst schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid."},{"id":"e2","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3cf81165dfd58070517cc72a","quote":"Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst."},{"id":"e3","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;"}],"actor":{"text":"The heritage agency","evidenceIds":["e1"]},"action":{"text":"Informs the recognised intermunicipal heritage service in writing of the decision of the minister on the subsidy.","evidenceIds":["e1"]},"conditions":[{"text":"The minister has decided on the grant of the subsidy.","evidenceIds":["e1"]}],"exceptions":[{"text":"Transitional rule (Article 92 of the Flemish Government decree of 2 September 2022): until 1 January 2027, a recognised intermunicipal heritage service that was recognised before 1 January 2026, or that concluded a still running cooperation agreement before 1 January 2026, stays under the recognition and subsidy provisions that applied when it was recognised or when the agreement was concluded. This record does not state those earlier provisions.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.8, version 1455983 (publisher start 2026-01-01, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The earlier version of the recognition and subsidy provisions is not archived here, so its content is UNKNOWN. Article 92 does not say which moment counts for a service recognised before 2026 that concluded a new agreement in 2026; this is unresolved.","The article sets no term for this notice. The date of 30 April applies to the decision of the minister, not to the notice.","Negative scenario: a notice after 30 April does not by itself breach this paragraph.","LR5 improvement 2026-12-23: split from lk-90783a34-b213-47b9-b3b4-0bc03c7dae4c (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e3","e2"],"note":"Start of the present wording of Art. 10.1.8 of the heritage decree of 16 May 2014, changed by the Decree of 2 September 2022 with effect from 1 January 2026 (its Art. 94, a)). Transitional rule (Art. 92 of the same decree): until 1 January 2027 services recognised, or with a running agreement concluded, before 1 January 2026 stay under the earlier rules, so for them this rule does not apply from this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-90783a34-b213-47b9-b3b4-0bc03c7dae4c","evidenceIds":["e1"],"note":"Notice duty of the agency; e1 repeats its e2."},{"type":"DEPENDS_ON","target":"lk-4d2100e8-60c7-4523-bcc6-5d3770c80f83","evidenceIds":["e1"],"note":"The notice concerns the decision stated in that record."}]}
```

## lk-1ab2f693-5651-4f3f-817e-6cbcd55ffd88

- inputSha256: `cd3901a9353179b0288447dd56dbdbd49786e0a8734be248abe957600f33b64d`
- dependencyDigests: `{"lk-4524e278-4b5f-4cae-83e1-2e80f0f37ee9": "c4b7be45b1bff4611bda56ec96f911d1112a0c0be75c0efeb13334fed44caef2"}`
- passages: flemish-heritage-local-policy-amendment-2022-09-02/p-8d3fc0bc3a7ad6aa5254d4c0 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-f1d86b3ab59316d60b44535f (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-31655195145a0f4e0b2e61b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ab2f693-5651-4f3f-817e-6cbcd55ffd88","kind":"financial","title":"Flemish intermunicipal heritage service subsidy on agreements concluded before 2026: yearly health-index adjustment from 1 January 2023 on the December 2022 base (Flemish Government decree of 2 September 2022, Article 90)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-f1d86b3ab59316d60b44535f","quote":"Vanaf 1 januari 2023 worden de subsidies vermeld in artikel 10.1.10 die worden toegekend op basis van samenwerkingsovereenkomsten die zijn afgesloten vóór 2026, jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar voor de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022."}],"actor":{"text":"The authority that calculates the subsidy. The article uses the passive and names no body.","evidenceIds":["e1"]},"action":{"text":"Index the subsidies for intermunicipal heritage services (Article 10.1.10) on those agreements every year with the health index of December of the year before the subsidy is committed (vastlegging).","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is granted on the basis of a cooperation agreement concluded before 2026.","evidenceIds":["e1"]}],"timing":[{"text":"From 1 January 2023. The index used is that of December of the year before the commitment of the subsidy.","evidenceIds":["e1"]}],"quantities":[{"text":"Base index: the health index of December 2022.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the Flemish Government decree of 2 September 2022, Article 90 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Whether the third paragraph also governs, from 2028, a cooperation agreement concluded before 2026 that is then still running is not stated in the text. Reading Article 90 as the special rule for those agreements is an interpretation.","The subsidy amount for these agreements can follow an earlier version of Article 10.1.10 (Article 92 of the same decree); that version is not archived here, so the amount is UNKNOWN. The current amount in lk-122f2f2d-6bc9-49fe-bcbf-0a1c5c8166d7 is therefore not linked as the base.","Negative scenario: a subsidy on an agreement concluded on or after 1 January 2026 does not fall under this article.","LR5 improvement 2026-12-23: recorded as a successor of lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad (review claude-20261223-rv16b, package lp-b66b36060381a050959c1fb3), which gave the 2028 start and December 2027 base for every intermunicipal service.","The article gives no rounding rule and no index figures; none are stated here.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1"],"note":"Art. 90 of the Decree of 2 September 2022 itself names 1 January 2023 as the first day of the indexation. It covers only agreements concluded before 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked. The rule loses its effect when the last agreement concluded before 2026 ends."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-3e61e7b5-90b7-4a3b-839e-af70033f18ad","evidenceIds":["e1"],"note":"Transitional rule for the intermunicipal-service subsidy that the compound record left out."},{"type":"EXCEPTION_TO","target":"lk-4524e278-4b5f-4cae-83e1-2e80f0f37ee9","evidenceIds":["e1"],"note":"Sets another start date and base index for subsidies on agreements concluded before 2026."}]}
```

## lk-7078dd45-3882-440a-8be8-aeb8b42583e6

- inputSha256: `a2a7b50b56fffe1b95a25241fe1cd64ef695648a001b1ede9d52270b928c1a8a`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (context), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (cited), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7078dd45-3882-440a-8be8-aeb8b42583e6","kind":"obligation","title":"Besluit Vlaamse Codex Wonen art. 5.189 § 2, first paragraph, 6°, a) (version from 1 January 2026): for the electrical installation works of the renovation allowance (installing or replacing the elements that distribute power and telecom in the dwelling, including connection to the public grid and placing the meter installation), the installation's conformity with the AREI must be shown by an attestation of an accredited inspection body dated after the works and before the application date","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"6° voorbereidingswerken in functie van elektriciteit en sanitair:"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"c) sanitaire uitrusting: het vernieuwen van leidingen en afvoeren;"}],"actor":{"text":"Applicant for the allowance; in practice the electrical contractor's work must be inspected by an accredited inspection body (erkend keuringsorgaan).","evidenceIds":["e1"]},"action":{"text":"Electrical installation works count only with an AREI conformity attestation from an accredited inspection body.","evidenceIds":["e1"]},"conditions":[{"text":"Category 6° also covers replacing central-heating pipes (including floor or wall heating) and renewing plumbing pipes and drains.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The attestation must date from after the works and before the application date.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.189 is shown in its version from 1 January 2026 (version ID 1535853). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","The AREI inspection itself (who may inspect, what is checked) is under REG-36746b90 and was not read here.","Flie could remind the office that the customer will need an inspection attestation dated after the works; it must not state that an installation is compliant or that the attestation exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the Codex Vlaanderen version of Art. 5.189 of the Flemish Housing Code Decree of 11 September 2020. An earlier wording may have applied before. Which text covers applications filed before that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-84133a1c-d40c-4a0c-886d-54385754537d

- inputSha256: `94f67b0c866cc41c2e09341b02ced6bb282277f268626971e3adcfb82287d820`
- dependencyDigests: `{}`
- passages: flemish-integral-water-policy-decree-2018-codified/p-3b84570554dbd2835884b4b0 (context), flemish-integral-water-policy-decree-2018-codified/p-638b4e6340bf9254e701d353 (cited), flemish-integral-water-policy-decree-2018-codified/p-e00d013f49a9c02a4fff279b (cited), flemish-integral-water-policy-decree-2018-codified/p-1d07296aa7072abb39b834fb (context), flemish-sewage-plant-discharge-decree-2014/p-29361e8d12a648e6f96c6f0a (context), flemish-sewage-plant-discharge-decree-2014/p-c19928d3461a2b074766f8d5 (cited), flemish-sewage-plant-discharge-decree-2014/p-e9b2d9d0210027c2d8f09d24 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-84133a1c-d40c-4a0c-886d-54385754537d","kind":"obligation","title":"Integral water policy decree (decree of 18 July 2003 as coordinated on 15 June 2018) art. 2.6.2.1, §§ 1 and 2 (version from 23 January 2023), with art. 1, 18°, of the Flemish Government decree of 21 February 2014: the Vennootschap (nv Aquafin), under supervision of the Flemish Environment Agency, concludes a sanitation contract with the operator at the operator's own request or where the discharge or environmental permit imposes it as a special condition; for site dewatering ('bronbemaling') the contract covers non-household waste water from dewatering for which the Vennootschap gave written consent under VLAREM II art. 5.53.6.1.1, § 2, discharged into a public sewer connected to an operational public treatment plant or into such a plant through a supply pipe, for a period fixed in advance and not as the result of a calamity","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"De Vennootschap sluit in het kader van de aan haar toevertrouwde taken, vermeld in artikel 2.6.1.1.1., §2, en onder toezicht van de Vlaamse Milieumaatschappij, een saneringscontract met de exploitant op vraag van de exploitant zelf of wanneer dit als bijzondere voorwaarde in haar lozings- of omgevingsvergunning werd opgenomen en de exploitant aldus verplicht is een saneringscontract te sluiten."},{"id":"e2","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e3","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"De lozing kan permanent of tijdelijk van aard zijn, maar vindt steeds plaats gedurende een op voorhand vastgelegde periode en is niet het gevolg van een calamiteit als vermeld in artikel 2.6.2.2., §1, tweede lid."},{"id":"e4","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"§2. Het afvalwater dat het voorwerp uitmaakt van dit saneringscontract:\n1° is niet afkomstig uit huishoudelijke activiteiten."},{"id":"e5","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"2° en wordt geloosd in:\na) een openbare riolering aangesloten op een operationele openbare rioolwaterzuiveringsinstallatie;\nb) een operationele openbare rioolwaterzuiveringsinstallatie via een bestaande privaatrechtelijke of ten laste van de vergunde exploitant aan de Vennootschap voor uitvoering opgedragen toevoerleiding;"},{"id":"e6","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e7","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-c19928d3461a2b074766f8d5","versionId":"1380028","versionStart":"2019-01-01","quote":"18° de bronbemaling: bemaling die technisch noodzakelijk is voor de verwezenlijking van bouwkundige werken of de aanleg van openbare nutsvoorzieningen als vermeld in subrubriek 53.2 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"}],"actor":{"text":"nv Aquafin (the 'Vennootschap'), under the supervision of the Flemish Environment Agency (VMM), and the operator ('exploitant') of site dewatering who asks for, or under the permit must conclude, a sanitation contract.","evidenceIds":["e1","e7"]},"action":{"text":"Aquafin concludes a sanitation contract with the operator at the operator's own request or where the discharge or environmental permit imposes it as a special condition.","evidenceIds":["e1"]},"conditions":[{"text":"For dewatering, the contract covers the discharged waste water from dewatering for which a written consent of the Vennootschap was obtained under VLAREM II art. 5.53.6.1.1, § 2 (see the cross-reference limitation); the discharge may be permanent or temporary but always takes place during a period fixed in advance and does not result from a calamity.","evidenceIds":["e2","e3"]},{"text":"The contracted waste water is not from household activities, is discharged into a public sewer connected to an operational public treatment plant or into such a plant through a supply pipe (§ 2, 2°, a) and b)), and is covered by an environmental or discharge permit or by the Vennootschap's written consent for discharging dewatering water.","evidenceIds":["e4","e5","e6"]},{"text":"'Bronbemaling' in the 2014 decree is dewatering technically needed to carry out building works or to lay public utilities, as in sub-rubric 53.2 of the classification list (art. 1, 18°).","evidenceIds":["e7"]}],"limitations":["Source: flemish-sewage-plant-discharge-decree-2014 (Codex Vlaanderen WetgevingDocument 1023994, the Flemish Government decree of 21 February 2014), archived from Codex on 9 December 2026; Codex shows arts. 6, 10, 23, 25 and 29 in versions from 19 April 2014 and arts. 1, 9 and 22 in versions from 1 January 2019, all without an end date. A consolidation is not the Official Gazette: the Gazette texts were not read. Art. 2.6.2.1 is quoted from flemish-integral-water-policy-decree-2018-codified (Codex Vlaanderen WetgevingDocument 1030008), version from 23 January 2023 with no end date when saved on 10 December 2026; this too is a consolidation.","Cross-reference conflict, unsettled (documentation only). Art. 2.6.2.1 §§ 1 and 2 (version from 23 January 2023) tie the dewatering contract to a written consent of the Vennootschap given 'overeenkomstig artikel 5.53.6.1.1, §2' of VLAREM II. Since 8 April 2025 art. 5.53.6.1.1 has a single paragraph, the scope sentence, and no § 2; the consent rule now in VLAREM II is art. 5.53.6.1.3, § 5, second subparagraph, which requires the express consent of the treatment plant's operator for more than 10 m³ per hour discharged into a public sewer connected to a treatment plant. Reading A: the decree's reference is to be read as pointing to that successor rule, so a dewatering contract covers water discharged with the plant operator's consent (in practice above 10 m³ per hour). Reading B: the reference points to a paragraph that no longer exists, so for dewatering the contract rests only on the operator's request or a permit condition (§ 1, first subparagraph) and the permit route of § 2, 3°. The saved texts do not settle which applies, and the wording of no earlier version of art. 5.53.6.1.1 is archived: the saved decree of 23 December 2011 (flemish-environment-technical-update-decree-2011-12-23, art. 136, passage p-7dbbf3ce0b9ecd5981b701fa) repeals § 1 of that article from 31 March 2012, which shows that the article then had more than one paragraph but not what § 2 said; neither reading is chosen here.","Art. 2.6.2.1, § 2, 2°, c), also lists a public sewer whose connection to a treatment plant is planned in the zoning plan; it is not quoted here.","The minimum content of the contract (art. 2.6.2.1, § 3, second subparagraph, with art. 9 of the 2014 decree) is recorded in lk-f4ff0585-e539-444d-b3df-56ce82860601, and the standard contracts set by the economic regulator (art. 6 of the 2014 decree) in lk-83ab1e5c-6d18-410c-bfec-34dbdd8f6966; they are not repeated here.","The other successors of lk-4d4b032b-5974-42d5-acf8-3308a46ce843 hold the art. 22 application (lk-61bd4112-aed0-4a5e-af71-b7db78fadd6b), the art. 10 timetable and 48-hour report (lk-e5e86b49-5175-4f50-ac65-3cb3c5dac59c), the art. 10 nullity (lk-db736c56-3905-4760-ae71-413eda225edd) and the art. 25 28-day signature (lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869). The VLAREM II art. 5.53.6.1.3, § 5, consent rule for more than 10 m³ per hour and the sub-rubric 53.2 classification are recorded in lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd and lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d (see also lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac) and are not repeated here.","Who is the 'exploitant' of site dewatering (the contractor, the developer or the client) is not settled by the passages; which dewatering discharges need a sanitation contract is for the company to confirm with Aquafin.","LR5 improvement 2026-12-24: split from lk-24398a0f-d212-4645-adcd-7583cb2141a2 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b of package lp-01042f86d09b28037264ede4 (23 December 2026); claude-w25-rev-a found that it joined the contract-conclusion rule with the minimum contract content and the economic regulator's standard contracts. This record holds art. 2.6.2.1, §§ 1 and 2, with the art. 1, 18°, definition. Quotations re-checked against the archived texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-23","evidenceIds":["e1","e2","e4","e6"],"note":"Start of the Codex Vlaanderen version of Art. 2.6.2.1 of the coordinated Integral Water Policy Decree. The definition in Art. 1, 18° of the Decree of 21 February 2014 has its present version since 1 January 2019. An earlier wording may have applied before. The open cross-reference to VLAREM II that the record describes is not settled by this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-24398a0f-d212-4645-adcd-7583cb2141a2","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Atomic successor (art. 2.6.2.1, §§ 1 and 2: conclusion and scope of the sanitation contract) of the compound original, from the same archived texts."}]}
```

## lk-f4ff0585-e539-444d-b3df-56ce82860601

- inputSha256: `d0623da37efad1122a215a26ced9eceddfb0da14ea2d4e8dc97b18bdf19c5723`
- dependencyDigests: `{}`
- passages: flemish-integral-water-policy-decree-2018-codified/p-e00d013f49a9c02a4fff279b (context), flemish-integral-water-policy-decree-2018-codified/p-1d07296aa7072abb39b834fb (cited), flemish-integral-water-policy-decree-2018-codified/p-1c113466c7756898300f6c66 (context), flemish-sewage-plant-discharge-decree-2014/p-30714ca56bbea108fc0ca32f (context), flemish-sewage-plant-discharge-decree-2014/p-372b3947e7a60414a5d54bf8 (cited), flemish-sewage-plant-discharge-decree-2014/p-c194e50f0fa976b713d6fec6 (context), flemish-sewage-plant-discharge-decree-2014/p-29361e8d12a648e6f96c6f0a (context), flemish-sewage-plant-discharge-decree-2014/p-c19928d3461a2b074766f8d5 (cited), flemish-sewage-plant-discharge-decree-2014/p-e9b2d9d0210027c2d8f09d24 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4ff0585-e539-444d-b3df-56ce82860601","kind":"obligation","title":"Integral water policy decree (decree of 18 July 2003 as coordinated on 15 June 2018) art. 2.6.2.1, § 3, second subparagraph (version from 23 January 2023), with art. 9 of the Flemish Government decree of 21 February 2014: a sanitation contract of art. 2.6.2.1 contains at least (1°) for the Vennootschap (nv Aquafin), a list and the calculation method of the specific investment or operating costs needed to treat the waste water, (2°) the notification procedure for the discharge, (3°) a timetable of the planned discharge and the pollution loads that can be treated under the permit and (4°) for discharges from site dewatering, how the fee V is calculated; for site dewatering the contract contains the calculation method of the fee V","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-1d07296aa7072abb39b834fb","versionStart":"2023-01-23","quote":"Hierbij zullen de bepalingen van het contract inhoudelijk minstens bevatten:\n1° in hoofde van de Vennootschap, een opsomming en de berekeningswijze van de specifieke investeringskosten of exploitatiekosten, noodzakelijk voor de verwerking van het afvalwater;"},{"id":"e2","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-1d07296aa7072abb39b834fb","versionStart":"2023-01-23","quote":"2° de meldingsprocedure voor de lozing;\n3° een tijdschema van de geplande lozing en de vuilvrachten die conform de vergunning verwerkt kunnen worden;\n4° voor lozingen ten gevolge van een bronbemaling de wijze waarop de vergoeding V berekend wordt."},{"id":"e3","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-372b3947e7a60414a5d54bf8","versionId":"1380030","versionStart":"2019-01-01","quote":"In geval van een bronbemaling bevat het saneringscontract de berekeningswijze van de vergoeding V, vermeld in artikel 2.6.2.1, § 3, van het decreet van 18 juli 2003."},{"id":"e4","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-c19928d3461a2b074766f8d5","versionId":"1380028","versionStart":"2019-01-01","quote":"18° de bronbemaling: bemaling die technisch noodzakelijk is voor de verwezenlijking van bouwkundige werken of de aanleg van openbare nutsvoorzieningen als vermeld in subrubriek 53.2 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"}],"actor":{"text":"The parties to a sanitation contract of art. 2.6.2.1: nv Aquafin (the 'Vennootschap') and the operator ('exploitant'), including the operator of site dewatering.","evidenceIds":["e1","e3"]},"action":{"text":"The sanitation contract contains at least: for the Vennootschap, a list and the calculation method of the specific investment or operating costs needed to treat the waste water; the notification procedure for the discharge; a timetable of the planned discharge and the pollution loads that can be treated under the permit; and, for discharges from site dewatering, how the fee V is calculated.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For site dewatering, the contract contains the calculation method of the fee V referred to in art. 2.6.2.1, § 3 (2014 decree art. 9).","evidenceIds":["e3","e2"]},{"text":"'Bronbemaling' in the 2014 decree is dewatering technically needed to carry out building works or to lay public utilities, as in sub-rubric 53.2 of the classification list (art. 1, 18°).","evidenceIds":["e4"]}],"limitations":["Source: flemish-sewage-plant-discharge-decree-2014 (Codex Vlaanderen WetgevingDocument 1023994, the Flemish Government decree of 21 February 2014), archived from Codex on 9 December 2026; Codex shows arts. 6, 10, 23, 25 and 29 in versions from 19 April 2014 and arts. 1, 9 and 22 in versions from 1 January 2019, all without an end date. A consolidation is not the Official Gazette: the Gazette texts were not read. Art. 2.6.2.1 is quoted from flemish-integral-water-policy-decree-2018-codified (Codex Vlaanderen WetgevingDocument 1030008), version from 23 January 2023 with no end date when saved on 10 December 2026; this too is a consolidation.","Art. 2.6.2.1, § 3, first subparagraph, charges the Flemish Government with further rules on the form, the conditions, the procedure and the content of the contracts and on the treatability of the waste water; the 2014 decree is such a set of rules. Where treating the waste water needs specific investment or operating measures, arts. 7 and 8 of the 2014 decree (passages p-8c09f0add4ebabaaf3d0438d and p-53f2b9264b03920873ed8ea5) list further minimum content for those costs; they were read but are not stated here as separate rules.","How the fee V itself is computed is not stated in the passages read; this record says only that the contract must contain its calculation method.","Which contracts art. 2.6.2.1 covers is recorded in lk-84133a1c-d40c-4a0c-886d-54385754537d (with the unsettled VLAREM II art. 5.53.6.1.1, § 2, cross-reference) and the standard contracts of art. 6 of the 2014 decree in lk-83ab1e5c-6d18-410c-bfec-34dbdd8f6966.","LR5 improvement 2026-12-24: split from lk-24398a0f-d212-4645-adcd-7583cb2141a2 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b of package lp-01042f86d09b28037264ede4 (23 December 2026); claude-w25-rev-a found the minimum contract content to be a separate rule, and both reviewers found that the original omitted item 1° (specific investment or operating costs) and, in 3°, the pollution loads. This record states all four items of § 3, second subparagraph, with art. 9 of the 2014 decree. Quotations re-checked against the archived texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-23","evidenceIds":["e1","e2"],"note":"Start of the Codex Vlaanderen version of Art. 2.6.2.1 of the coordinated Integral Water Policy Decree. Arts. 1 and 9 of the Decree of 21 February 2014 have their present versions since 1 January 2019. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-24398a0f-d212-4645-adcd-7583cb2141a2","evidenceIds":["e2","e3"],"note":"Atomic successor (art. 2.6.2.1, § 3, second subparagraph, and 2014 decree art. 9: minimum content of the contract) of the compound original, from the same archived texts."}]}
```

## lk-2172a676-6e1f-4525-a76d-5d17552973bf

- inputSha256: `cf4a0dec2036db88082c842795418c5c2bc687f84c927ac928ca4880612dc6ad`
- dependencyDigests: `{}`
- passages: flemish-municipal-permit-acts-list-decree-2026-02-06/p-dae89634d07782b72dbcbe5e (context), flemish-municipal-permit-acts-list-decree-2026-02-06/p-2709d79c47a10052b0f795b0 (cited), flemish-municipal-permit-acts-list-decree-2026-02-06/p-b0f720f91e841c2228578aac (cited), flemish-municipal-permit-acts-list-decree-2026-02-06/p-cae93e02fa5c8d4094259f49 (context), flemish-municipal-permit-acts-list-decree-2026-02-06/p-3cd7602293e0f4d83969ce5c (cited), flemish-municipal-permit-acts-list-decree-2026-02-06/p-cd5b218cbf13847b77e80e65 (context), flemish-municipal-permit-acts-list-decree-2026-02-06/p-0be7c6f7e09f0ec59d86176c (context), flemish-municipal-permit-acts-list-decree-2026-02-06/p-580a8c3d2930a3bed5e8e397 (cited), flemish-municipal-permit-acts-list-decree-2026-02-06/p-2d85b8c9249b1b3e5b177af4 (context), vcro-codex/p-0b1ebeed58d3a71c17d879b1 (context), vcro-codex/p-598982f71e4140d4a06dc4f5 (cited), vcro-codex/p-2926c75157a1cb2268911a51 (cited), vcro-codex/p-1a504b44b424bd2d70709501 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2172a676-6e1f-4525-a76d-5d17552973bf","kind":"reference","title":"Flemish Government decree of 6 February 2026 on the limitative list of municipal permit duties (in force 1 March 2026): a municipal council may, only by an urban-development regulation and only for the listed acts, impose a permit duty for otherwise exempt or non-permit-bound acts: felling high-stem trees within 15 m of the dwelling or farm or company buildings, felling trees with a trunk circumference of 50 cm to 1 m inside or outside that radius (unless felled for the reasons of art. 6.1 of the permit-free acts decree), felling or grubbing inventoried woody plantings with heritage value, and listed roof and external-wall works on protected monuments and goods in protected town- and villagescapes, or on unprotected heritage in a delimited part of the territory, including replacing roofing and gutters, changing finishes, joinery, adding advertising, solar panels or solar water heaters and outdoor heat-pump and air-conditioning units; the regulation must name the points it uses and cannot deviate from their wording","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"Voor de volgende stedenbouwkundige handelingen kan de gemeenteraad met een stedenbouwkundige verordening een vergunningsplicht invoeren:"},{"id":"e2","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"1° hoogstammige bomen vellen die geen deel uitmaken van een bos, die liggen binnen een straal van maximaal vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;"},{"id":"e3","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"2° bomen vellen die op een hoogte van één meter boven het maaiveld een stamomtrek tussen 50 centimeter en één meter hebben, en die liggen buiten een straal van vijftien meter"},{"id":"e4","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"3° bomen vellen die op een hoogte van één meter boven het maaiveld een stamomtrek tussen 50 centimeter en één meter hebben, en die liggen binnen een straal van maximaal vijftien meter"},{"id":"e5","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"4° houtige beplantingen met erfgoedwaarde, opgenomen in de inventaris van landschappelijk erfgoed, vermeld in artikel 4.1.1, eerste lid, 4°, van het Onroerenderfgoeddecreet van 12 juli 2013, vellen of rooien;"},{"id":"e6","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"5° de volgende handelingen aan het dak en de buitenmuren uitgevoerd aan beschermde monumenten en aan goederen in beschermde stads- en dorpsgezichten:\na) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;\nb) het wijzigen van de kleur van de afwerkingslagen;"},{"id":"e7","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"d) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;"},{"id":"e8","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"f) het aanbrengen van publiciteitsinrichtingen;\ng) het aanbrengen van zonnepanelen of zonneboilers, of van bovengrondse onderdelen van warmtepompen en airco’s."},{"id":"e9","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"6° de handelingen, vermeld in punt 5°, uitgevoerd aan niet beschermd onroerend erfgoed. De gemeentelijke stedenbouwkundige verordening bakent het deel van het grondgebied af"},{"id":"e10","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"1° hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft;"},{"id":"e11","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"De gemeentelijke stedenbouwkundige verordening, vermeld in het eerste lid, geeft aan voor welke van de punten, vermeld in het eerste lid, 1° tot en met 6°, de gemeente in kwestie een vergunningsplicht invoert. De gemeentelijke stedenbouwkundige verordening kan daarbij niet afwijken van de tekst van die punten."},{"id":"e12","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-b0f720f91e841c2228578aac","versionId":"1539374","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e13","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-3cd7602293e0f4d83969ce5c","versionId":"1539389","quote":"Het basisprincipe hierbij is dat alleen de Vlaamse Regering bepaalt welke handelingen vergunnings-plichtig, meldingsplichtig of vrijgesteld zijn."},{"id":"e14","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-580a8c3d2930a3bed5e8e397","versionId":"1539389","quote":"Met andere woorden, aangezien voorliggend besluit in werking treedt op 1 maart 2026, dienen gemeentelijke of provinciale stedenbouwkundige verordeningen die een vergunningsplicht (of meldingsplicht) bevatten voor handelingen die niet voorkomen op de limitatieve lijst, aangepast te worden tegen 1 maart 2028.\nZijn deze niet aangepast, worden deze op dat ogenblik van rechtswege opgeheven."},{"id":"e15","sourceId":"vcro-codex","passageId":"p-598982f71e4140d4a06dc4f5","versionId":"1510519","versionStart":"2024-07-20","quote":"Een gemeentelijke stedenbouwkundige verordening kan voor het gehele grondgebied van de gemeente of voor een deel ervan, alleen een vergunningsplicht invoeren voor vrijgestelde of niet-vergunningsplichtige stedenbouwkundige handelingen die voorkomen op een door de Vlaamse Regering vast te stellen limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau."},{"id":"e16","sourceId":"vcro-codex","passageId":"p-2926c75157a1cb2268911a51","versionId":"1510520","versionStart":"2024-07-20","quote":"Bepalingen in bestaande gemeentelijke of provinciale stedenbouwkundige verordeningen die bijkomende vergunningsplichten ingevoerd hebben, die niet zijn voorzien in artikel 4.2.5, worden van rechtswege opgeheven twee jaar na de datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld."},{"id":"e17","sourceId":"vcro-codex","passageId":"p-2926c75157a1cb2268911a51","versionId":"1510520","versionStart":"2024-07-20","quote":"Bepalingen in bestaande gemeentelijke of provinciale stedenbouwkundige verordeningen die bijkomende meldingsplichten regelen, worden van rechtswege opgeheven twee jaar na de datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld."},{"id":"e18","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"c) het aanbrengen, verwijderen, vervangen of wijzigen van de textuur of samenstelling van de afwerkingslagen, inclusief het verwijderen van voegen en het hervoegen;"},{"id":"e19","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-2709d79c47a10052b0f795b0","versionId":"1539373","versionStart":"2026-03-01","quote":"e) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;"}],"actor":{"text":"The municipal council, which may impose the permit duty; clients and contractors carrying out the listed acts in a municipality that has done so.","evidenceIds":["e1"]},"action":{"text":"A municipality may make the listed acts subject to an environmental permit for urban-development acts only through a municipal urban-development regulation that names the points it uses, without deviating from their wording (VCRO art. 4.2.5: a municipal regulation can impose a permit duty only for exempt or non-permit-bound acts on the list set by the Flemish Government).","evidenceIds":["e1","e11","e13","e15"]},"conditions":[{"text":"Tree felling outside a forest: high-stem trees (trunk circumference of one metre at one metre above ground) within at most 15 m of the dwelling, farm dwelling or buildings, or company dwelling or buildings; and trees with a circumference between 50 cm and 1 m, inside or outside that 15 m radius. No permit duty if the trees are felled for the reasons of art. 6.1, first paragraph, 2° to 7°, of the permit-free acts decree.","evidenceIds":["e2","e3","e4","e10"]},{"text":"Felling or grubbing woody plantings with heritage value listed in the inventory of landscape heritage.","evidenceIds":["e5"]},{"text":"Roof and external-wall works on protected monuments and goods in protected town- and villagescapes: removing, replacing or changing roofing and gutters, changing the colour or texture of finishes (including repointing), external joinery, doors, windows, shutters and gates, fixed elements, wrought iron and sculpture, advertising, solar panels or solar water heaters and above-ground parts of heat pumps and air conditioners.","evidenceIds":["e6","e7","e8","e18","e19"]},{"text":"The same works on unprotected immovable heritage, only in a part of the territory the regulation delimits for its architectural, urban-planning, aesthetic, cultural, historical or scientific value.","evidenceIds":["e9"]}],"timing":[{"text":"In force 1 March 2026. Older municipal or provincial regulations: under art. 4.2.6 of the VCRO, provisions with additional permit duties not provided for in art. 4.2.5, and provisions with additional notification duties, are repealed by law two years after the date on which the Flemish Government established the list. The report to the government counts from the entry into force and gives 1 March 2028 (regulations not adapted by then lapse on that date); counted from the date of the decree, 6 February 2026, it would be 6 February 2028. The saved texts do not settle which date applies.","evidenceIds":["e12","e14","e16","e17"]}],"quantities":[{"text":"15 m radius; trunk circumference 50 cm to 1 m, or 1 m for high-stem trees, measured at 1 m above ground.","evidenceIds":["e2","e3","e10"]}],"limitations":["Archived Codex Vlaanderen text of the Flemish Government decree of 6 February 2026 on the limitative list of urban-development acts for which a municipality can impose a permit duty (flemish-municipal-permit-acts-list-decree-2026-02-06, SHA-256 b660c888…), art. 1 in its version from 1 March 2026, with the report to the government. Later amendments were not checked.","Per the report the basic principle is that only the Flemish Government decides which acts need a permit, a notification or nothing; arts. 4.2.5 and 4.2.6 of the VCRO were read on 10 December 2026 in the archived consolidation (vcro-codex, versions dated from 20 July 2024). Art. 4.2.6 counts the two years from the date on which the Flemish Government established the list, the report from the entry into force of this decree (1 March 2028); the report is explanation, not operative text, so the date of the lapse is shown with both readings and is not settled. Whether arts. 71 and 79 of the decree of 17 May 2024, which the notification amendment decree of 6 February 2026 brings into force on 1 March 2026, bear on these two VCRO articles was not checked. Art. 6.1 of the permit-free acts decree and the heritage inventories were not read for this proposition.","Whether a given municipality has adopted such a regulation, and which points it uses, is local law that is not archived.","For Flie: whether a job in a given municipality needs a permit under such a regulation depends on local rules and facts Flie cannot verify; Flie may at most record the company's own note for a site as unvalidated office data.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e12","e1"],"note":"Start of the Decree of 6 February 2026, set by its Art. 2. Arts. 4.2.5 and 4.2.6 of the VCRO have their present versions since 20 July 2024. Older municipal rules that go further lapse two years after the list was established; the record leaves open whether that is counted from 6 February or 1 March 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-01a7e45b-c99e-4162-81d2-64ad333e7bbc

- inputSha256: `a80a81b6cd0aca31991fee5fe28dbb4c8fc82aa646b7281f96781eef44dd810c`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-612e2828dbce547499bd7f1e (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-ceff2984efa898b2ebb03c35 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-6e99602299f89c2d29fb47ff (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42ee725443127d536fc8cda7 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d5d4db045e2f51231c3d332d (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27e7678ad765cd40414439f (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-aac9b92b494f580bde582114 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-c518a591c8b56810a9595ca2 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a20f3de007063811cddb9c42 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01a7e45b-c99e-4162-81d2-64ad333e7bbc","kind":"prohibition","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 58: without the distribution network operator's permission it is prohibited to enter the sites or buildings it operates or parts of distribution installations in operation or under construction, or to hinder in any way the operator's staff or other authorised persons in accessing distribution installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-ceff2984efa898b2ebb03c35","quote":"Art. 58. Het is verboden om zonder toelating van de distributienetbeheerder:"},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-ceff2984efa898b2ebb03c35","quote":"zich te begeven op de terreinen of in de gebouwen die de distributienetbeheerder exploiteert;"},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-ceff2984efa898b2ebb03c35","quote":"het personeel van de distributienetbeheerder of iedereen die daarvoor de toelating heeft, op welke manier dan ook de toegang tot alle distributie-installaties te verhinderen of te belemmeren."},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d5d4db045e2f51231c3d332d","quote":"Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75,"},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-c518a591c8b56810a9595ca2","quote":"Inwerkingtreding : 26 juli 2026"}],"actor":{"text":"Anyone (no actor is named), including site crews working next to operator sites.","evidenceIds":["e1"]},"action":{"text":"Does not enter operator sites, buildings or installations, or obstruct authorised access to installations, without the operator's permission.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies also to existing distribution installations (art. 3, third paragraph).","evidenceIds":["e4"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified. The extraction replaced the degree and section signs (and some accented letters) with U+FFFD, so the quotations avoid them and numbered points are paraphrased.","Point 2 (entering parts of installations in operation or under construction) is paraphrased because its quoted text contains replaced characters.","The rule on existing installations is art. 3, third paragraph (art. 78 cites it so); the index labels that passage \"Art. 7\" only because its sentence begins with \"Artikel 7 tot en met 10\".","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-26","evidenceIds":["e5"],"note":"Entry into force that Justel shows for the Flemish Government Decree of 29 May 2026 on the safety of natural-gas distribution; the decree has no start clause of its own. Art. 58 is original text. For existing installations it applies through Art. 3, third paragraph."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec

- inputSha256: `b00d382ff8359dc3be0d4daf037fb8b8587972f20528e9c08163603cf9e5795a`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b8749ff0e5f6ca8552a7fcab (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-63b97ce200a8237d7528ffbd (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b18340795e56ad625a163684 (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-aac9b92b494f580bde582114 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-c518a591c8b56810a9595ca2 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a20f3de007063811cddb9c42 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec","kind":"definition","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 2, 8°, read with the royal decree of 21 September 1988 on works near pipelines for gaseous and other products, art. 1, 2° to 4°: a third party (derde) is any person who, as designer, client (bouwheer) or contractor, draws up a site design, has works carried out or carries them out near pipelines; the client is whoever decides to have works carried out, whether or not using others; the designer is whoever is charged with studying the works and drawing up a design; the contractor is whoever carries out works for own account or for a client, but outside an employment contract","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"8° derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1, 2° tot en met 4°, van het koninklijk besluit van 21 september 1988"},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;"},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"2° de bouwheer: elke natuurlijke of rechtspersoon die beslist werken te verwezenlijken, ongeacht of die voor het ontwerp of de uitvoering van de werken een beroep doet op derden;"},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"3° de ontwerper: elke natuurlijke persoon of rechtspersoon belast met de studie van de uit te voeren werken en het opstellen van een ontwerp;"},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"4° de aannemer: elke natuurlijke persoon of rechtspersoon die werken uitvoert, hetzij voor eigen rekening, hetzij voor rekening van een bouwheer doch buiten een arbeidsovereenkomst;"},{"id":"e6","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-c518a591c8b56810a9595ca2","quote":"Inwerkingtreding : 26 juli 2026"}],"actor":{"text":"Designers, clients and contractors who draw up a site design for, order or carry out works near natural-gas distribution pipes in Flanders.","evidenceIds":["e1","e2"]},"action":{"text":"Are \"third parties\" in the sense of the natural-gas distribution safety decree, to whom its duties for works near pipes are addressed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Client (bouwheer): any natural or legal person who decides to have works carried out, whether or not it calls on others for their design or execution.","evidenceIds":["e3"]},{"text":"Designer (ontwerper): any natural or legal person charged with studying the works and drawing up a design.","evidenceIds":["e4"]},{"text":"Contractor (aannemer): any natural or legal person who carries out works for its own account or for a client, but outside an employment contract; read literally, a construction company is the contractor and its employees working under an employment contract are not contractors in this sense.","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation of the royal decree of 21 September 1988 (pipelines-works-royal-decree-1988, SHA-256 5f0c06c7…, text updated to 9 May 2019); the passage carries no version dates. That decree governs works near transmission installations (holders of a transport permit); the Flemish decree borrows only its definitions of designer, client and contractor. Later amendments of the royal decree were not checked.","Archived text of the Flemish Government decree of 29 May 2026 on the safety of natural-gas distribution (flemish-natural-gas-distribution-safety-decree-2026-05-29); the passage carries no version dates. The duties addressed to third parties are in the companion propositions on arts. 48 and 51 (lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05). The special technical provisions of art. 75 that those duties refer to were not found in the archive and remain open.","Whether a worker personally bears a duty under other rules (for example well-being at work) is outside this definition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-natural-gas-distribution-safety-decree-2026-05-29, pipelines-works-royal-decree-1988 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-26","evidenceIds":["e6"],"note":"Entry into force that Justel shows for the Flemish Government Decree of 29 May 2026 on the safety of natural-gas distribution; the decree has no start clause of its own. Art. 2, 8° is original text. The definitions of the Royal Decree of 21 September 1988 to which it refers have their present wording since 1 July 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-166307a6-3658-4342-9c67-940e55056988

- inputSha256: `87f45003b971c8f5af71bb996ca32853427ef855287994b1cb27035852bbc0ed`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-2f3187a5fd66c3e8481d8a15 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-2da08c885cdb9db3183cf1d6 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-7ae9de1cefa969227f084f52 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-f5a7cb0647b7bd8840c09023 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d6056007d2d050f1f6c6a30b (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-6d9203121c353d9184c926f8 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42ee725443127d536fc8cda7 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d5d4db045e2f51231c3d332d (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27e7678ad765cd40414439f (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-aac9b92b494f580bde582114 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-c518a591c8b56810a9595ca2 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a20f3de007063811cddb9c42 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-166307a6-3658-4342-9c67-940e55056988","kind":"threshold","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 17 with art. 54: when underground installations are laid near existing pipes, the minimum distances are 10 cm at a crossing and 20 cm for a parallel route (kept free around the whole outside of the pipe), and a zone 10 cm wide on each side up to finished ground level is kept free lengthwise above the pipe; the parties concerned may agree exceptions with special compensating safety measures; the third party respects these distances and increases them where possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-2da08c885cdb9db3183cf1d6","quote":"Art. 17. Bij de aanleg van ondergrondse installaties in de buurt van bestaande leidingen worden de volgende minimumafstanden ge"},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-2da08c885cdb9db3183cf1d6","quote":"10 centimeter in geval van een kruising;"},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-2da08c885cdb9db3183cf1d6","quote":", waar bijgevolg een afstand van 20 centimeter rondom de volledige buitenkant van de leiding wordt vrijgehouden."},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-2da08c885cdb9db3183cf1d6","quote":"In langsrichting boven de leiding wordt een zone, met een breedte van 10 centimeter langs rechts en langs links, en hoogte tot aan het afgewerkte grondniveau vrijgehouden."},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-2da08c885cdb9db3183cf1d6","quote":"kunnen de betrokken partijen bij overeenkomst uitzonderingen bepalen via bijzondere compenserende veiligheidsmaatregelen overeenkomstig de bijzondere technische bepalingen."},{"id":"e6","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d6056007d2d050f1f6c6a30b","quote":"Art. 54. De derde respecteert de minimumafstanden, vermeld in artikel 17, en vergroot die afstanden waar dat mogelijk is."},{"id":"e7","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d5d4db045e2f51231c3d332d","quote":"Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75,"},{"id":"e8","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-c518a591c8b56810a9595ca2","quote":"Inwerkingtreding : 26 juli 2026"}],"actor":{"text":"Whoever lays underground installations near existing gas pipes, in particular the third party (designer, client or contractor working near pipelines).","evidenceIds":["e1","e6"]},"action":{"text":"Keeps the minimum distances to the gas pipe and the free zone above it, and increases them where possible.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"Art. 17 applies also to existing distribution installations (art. 3, third paragraph).","evidenceIds":["e7"]}],"exceptions":[{"text":"By way of derogation from the two minimum distances (10 cm crossing, 20 cm parallel), the parties concerned may agree exceptions with special compensating safety measures under the special technical provisions; the free zone above the pipe is not named in the derogation.","evidenceIds":["e5"]}],"quantities":[{"text":"10 cm at a crossing; 20 cm around the whole outside of the pipe for a parallel route.","evidenceIds":["e2","e3"]},{"text":"A zone 10 cm to the left and right, up to finished ground level, kept free lengthwise above the pipe.","evidenceIds":["e4"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified. The extraction replaced the degree and section signs (and some accented letters) with U+FFFD, so the quotations avoid them and numbered points are paraphrased.","Art. 54 (p-d6056007d2d050f1f6c6a30b) is outside this batch and was cited as context. The \"bijzondere technische bepalingen\" are not saved.","The rule on existing installations is art. 3, third paragraph (art. 78 cites it so); the index labels that passage \"Art. 7\" only because its sentence begins with \"Artikel 7 tot en met 10\".","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-26","evidenceIds":["e8"],"note":"Entry into force that Justel shows for the Flemish Government Decree of 29 May 2026 on the safety of natural-gas distribution; the decree has no start clause of its own. Art. 17 is original text. For existing installations it applies through Art. 3, third paragraph; Art. 54 starts on the same day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-3641d4eee29f1692eb6fa4f5 (cited by lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De minister kan een erfgoedpremie via oproep toekennen. Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen.
Enkel onroerend erfgoed dat in zijn totaliteit beschermd is, komt hiervoor in aanmerking.
De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5.
In afwijking van artikel 11.2.1, eerste lid, kunnen energiebesparende maatregelen, beveiligingswerkzaamheden en werken of diensten die opgelegd zijn door andere regelgeving of bijdragen aan de doelstelling, vermeld in de oproep ook in aanmerking komen voor een erfgoedpremie via oproep als dit bepaald is in de oproep en als voldaan is aan de voorwaarden daarin.
```

### flemish-heritage-government-decree-2014 p-f31a7d404c83790e195858ed (cited by lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Het saldo van de erfgoedpremie kan, nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt, worden uitbetaald nadat hij het agentschap in het bezit heeft gesteld van:
1° een eindverslag dat, als dat van toepassing is, de volgende documenten bevat:
a) de werfverslagen;
b) het proces-verbaal van de oplevering, aangevuld met een evaluatief relaas van de wijze waarop de aannemers de werken of diensten hebben uitgevoerd;
c) de resultaten of verslagen van onderzoeken, analyses en controles, uitgevoerd tijdens en na de werken;
d) een vergelijkend fotografisch verslag;
e) een opgave van de ontwerper(s), de hoofdaannemer en de onderaannemers met vermelding van de uitgevoerde werken of diensten en contactgegevens;
f) de richtlijnen voor verder beheer en onderhoud met het oog op de opgelegde toestandsrapporten;
g) de as-builtattesten, vermeld in artikel 4.2.9 van de Vlaamse Codex Ruimtelijke Ordening;
h) een beknopte toelichting bij de uitgevoerde werken of diensten en de verwerkte materialen die niet in het premiedossier opgenomen waren;
i) productfiches van de aangewende materialen die niet in het premiedossier vermeld waren;
2° een afrekening, die volgens post gerelateerd is aan de kostenraming;
3° betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de erfgoedpremie volledig betaald zijn.
4° als een aanvullende premie van 10%, als vermeld in artikel 11.2.12, § 1, werd toegekend, een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode tussen de aanvraag en de toekenning van de premie.
In de oproep kan de minister de nadere regels voor de inhoud van de in te dienen documenten bepalen.
Na controle van de ingediende stukken en de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie, in geval van akkoord, uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1a8ad461cfc3f39bb19ef64e (context by lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-997efe95-68dc-4667-8d2a-6208181c0ba1, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
De premienemer dient het beheersplan of het eindverslag van het voorafgaande onderzoek na oplevering van de opdracht in bij het agentschap en verzoekt schriftelijk of via het daarvoor voorziene digitale platform om de uitbetaling van de onderzoekspremie. Hij voegt ook de nodige betalingsbewijzen toe die aantonen dat de werkzaamheden of diensten die in aanmerking komen voor de premie volledig betaald zijn.
Als het beheersplan wordt goedgekeurd, of als vastgesteld wordt dat het voorafgaand onderzoek correct is uitgevoerd, gaat het agentschap over tot de uitbetaling van de onderzoekspremie.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-8d23b9ff0dd8a54073676546 (context by lk-8b071841-ed87-41e4-af5a-3763dbe36266)

```text
Bij de uitbetaling van de erfgoedpremie wordt alleen rekening gehouden met de werken of diensten die werkelijk en volgens de regels van de kunst en volgens de beslissing vermeld in artikel 11.2.30 zijn uitgevoerd, die door het agentschap goedgekeurd zijn, en die, in voorkomend geval, bewezen kunnen worden aan de hand van betalingsbewijzen.
```

### flemish-heritage-government-decree-2014 p-9bccc3917c0762e46b4b037d (cited by lk-8b071841-ed87-41e4-af5a-3763dbe36266)

```text
In de volgende gevallen wordt een premienemer geacht afstand te doen van de erfgoedpremie via oproep:
1° hij heeft de werken of diensten niet uitgevoerd binnen de maximale uitvoeringstermijn vermeld in de oproep. De maximale uitvoeringstermijn gaat in op de dag na de dag van de toekenning vermeld in artikel 11.2.31;
2° hij heeft niet conform artikel 11.2.37 verzocht om de uitbetaling van het saldo van de erfgoedpremie binnen een termijn van een jaar, die ingaat op de dag na de laatste dag van de maximale uitvoeringstermijn vermeld in de oproep.
In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kunnen de termijnen, vermeld in het eerste lid, eenmalig verlengd worden. Daarvoor richt de premienemer vóór de termijn, vermeld in het eerste lid, is verstreken, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-39eaaaddaf1b47f2618e7bf5 (context by lk-8b071841-ed87-41e4-af5a-3763dbe36266)

```text
...
```

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (cited by lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-a1b10115-2fae-4c13-9457-a6d185faefee)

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

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (cited by lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-a1b10115-2fae-4c13-9457-a6d185faefee)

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

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (context by lk-8b071841-ed87-41e4-af5a-3763dbe36266)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

### flemish-heritage-government-decree-2014 p-6aba67d1b6b25826325e8b74 (context by lk-8b071841-ed87-41e4-af5a-3763dbe36266)

```text
§7. Teveel uitbetaalde bedragen worden teruggevorderd.
Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-467b84663d4bffd011691638 (cited by lk-8b071841-ed87-41e4-af5a-3763dbe36266)

```text
De werken en diensten kunnen ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van de uitgevoerde werken en diensten.
Als andere overheidsbijdragen aangevraagd worden, voegt de premienemer bij het verzoek tot uitbetaling van het saldo van de erfgoedpremie of onderzoekspremie een volledig overzicht van die andere overheidsbijdragen. Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de premie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde kostprijs. Het agentschap brengt de aanvrager onverwijld op de hoogte van de beslissing om die voormelde vermindering toe te passen.
Voor hetzelfde werk of dezelfde dienst is een cumulatie tussen de volgende premies, subsidies en fiscale voordelen uitgesloten:
1° een erfgoedpremie volgens de standaardprocedure:
2° een erfgoedpremie via oproep;
3° een onderzoekspremie;
4° een premie voor archeologisch vooronderzoek met ingreep in de bodem;
5° een premie voor buitensporige opgravingskosten;
6° een projectsubsidie als vermeld in artikel 10.3.2;
7° een verlaging van de schenkbelasting, als vermeld in artikel 2.8.4.4.1 Vlaamse Codex Fiscaliteit van 13 december 2013;
8° een verlaging van de verkooprechten, als vermeld in artikel 2.9.4.2.10 Vlaamse Codex Fiscaliteit van 13 december 2013;
9° een erfgoedpremie volgens de bijzondere procedure;
10° een restauratiepremie op basis van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten;
11° een premie voor archeologisch onderzoek van menselijke inhumatieresten;
12° een premie in het kader van een meerjarenpremieovereenkomst, als vermeld 11.4.1;
13° een beheerssubsidie, als vermeld in artikel 9 van het besluit van de Vlaamse regering van 2 februari 2024 over Vlaamse erfgoednetwerken
Een beheersvergoeding op basis van een beheersovereenkomst als vermeld in artikel 10.2.1 kan niet gecumuleerd worden met de premies, subsidies en fiscale voordelen, vermeld in het derde lid
```

### flemish-heritage-government-decree-2014 p-db8b6f8a68e5627f32f44734 (context by lk-8b071841-ed87-41e4-af5a-3763dbe36266)

```text
§1. In dit artikel wordt verstaan onder Agentschap Justitie en Handhaving: het agentschap, opgericht bij het besluit van de Vlaamse Regering van 3 september 2021 tot oprichting van het intern verzelfstandigd agentschap "Agentschap Justitie en Handhaving".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-682046e407e1f8f608cdd6b5 (context by lk-8b071841-ed87-41e4-af5a-3763dbe36266)

```text
Artikel 83. ( 21/10/2022 - ... )
In hetzelfde besluit, het laatste gewijzigd door het besluit van de Vlaamse Regering van 10 mei 2019, wordt een artikel 9/2 ingevoegd, dat luidt als volgt:
"Art. 9/2. Het hoofd van Onroerend Erfgoed kan onder de personeelsleden van Onroerend Erfgoed de personeelsleden, vermeld in artikel 11.3.1 van het Onroerenderfgoeddecreet van 12 juli 2013 aanwijzen.".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-83379f8e934044aa1641b1f5 (cited by lk-8b071841-ed87-41e4-af5a-3763dbe36266)

```text
Afdeling 3. Wijzigingen van het besluit van de Vlaamse Regering van 2 juli 2021 over de oproepen in 2021 voor een erfgoedpremie in het kader van relance (... - ...)
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-0d5919a7ad1286f7ec273ece (cited by lk-8b071841-ed87-41e4-af5a-3763dbe36266)

```text
Artikel 84. ( 21/10/2022 - ... )
Aan artikel 1 worden de volgende wijzigingen aangebracht:
1° de zinsnede "11.2.30 en 11.2.31" wordt vervangen door de zinsnede "11.2.30, 11.2.31 en 11.2.41, eerste lid, 2° ";
2° aan het tweede lid, wordt een punt 7° toegevoegd, dat luidt als volgt:
"7° de premienemer verzoekt op straffe van verval van de premie uiterlijk op 1 maart 2026 om de uitbetaling van het saldo van de erfgoedpremie.".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-17be302ac540581b83139e66 (context by lk-8b071841-ed87-41e4-af5a-3763dbe36266)

```text
HOOFDSTUK 2. Slotbepalingen (... - ...)
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-c21912fa6039338795468ed4 (context by lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a, lk-a6010b72-2277-4e65-a5e6-b5186ace6219, lk-d76bd5d6-b22a-456b-a46f-b7de8f372739)

```text
Art. 31. Ontvankelijke premieaanvragen op basis van het Varenderfgoedbesluit van 27 november 2015, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-d371d3dc3db90efbb37f2f9c (cited by lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a, lk-a6010b72-2277-4e65-a5e6-b5186ace6219, lk-d76bd5d6-b22a-456b-a46f-b7de8f372739)

```text
Art. 32. Dit besluit treedt in werking op 15 april 2026.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-5227b720824589aaaee1f0bc (context by lk-8b071841-ed87-41e4-af5a-3763dbe36266, lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a, lk-a6010b72-2277-4e65-a5e6-b5186ace6219, lk-d76bd5d6-b22a-456b-a46f-b7de8f372739)

```text
Art. 33. De Vlaamse minister, bevoegd voor het onroerend erfgoed, is belast met de uitvoering van dit besluit.
```

### flemish-heritage-government-decree-2014 p-16a66fbf8fb65b92670da869 (context by lk-9328a9bd-46f1-4732-b4bb-3ae1d906db59)

```text
Het agentschap onderzoekt of de aanvraag in aanmerking komt voor een onderzoekspremie, en neemt een beslissing binnen een termijn van negentig dagen, die ingaat op de dag na de indiening van de aanvraag.
In geval van akkoord wordt de onderzoekspremie vastgelegd, waarna een kopie van dit besluit schriftelijk of via het daarvoor voorziene digitale platform aan de aanvrager wordt bezorgd, in voorkomend geval samen met de beslissing van het agentschap over de toelating voor de aangevraagde handelingen.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. De termijn vermeld in het eerste lid wordt geschorst tijdens de voormelde termijn voor het toevoegen van ontbrekende gegevens of documenten. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als het dossier niet in aanmerking komt voor een onderzoekspremie of als de waarborgen voor een vakkundige uitvoering onvoldoende worden geacht, weigert het agentschap de aanvraag. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
In geval van een voorafgaand onderzoek brengt de premienemer het agentschap minstens vijftien dagen voor de aanvang ervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de start en van de vastgelegde uitvoeringstermijn ervan.
```

### flemish-heritage-government-decree-2014 p-6b22a87927cd505a937a3d86 (cited by lk-9328a9bd-46f1-4732-b4bb-3ae1d906db59)

```text
Een premienemer wordt geacht afstand te doen van de onderzoekspremie als hij niet, overeenkomstig artikel 11.3.12, verzoekt om de uitbetaling ervan binnen twee jaar vanaf de dag die volgt op de kennisgeving van de beslissing waarmee het agentschap de uitvoering van voorafgaand onderzoek goedkeurt.
In uitzonderlijke omstandigheden en na uitdrukkelijke toestemming van het agentschap kan de termijn, vermeld in het eerste lid, eenmalig verlengd worden. Daarvoor richt de premienemer vóór de termijn verstreken is, schriftelijk of via het daarvoor voorziene digitale platform een gemotiveerd verzoek aan het agentschap.
```

### flemish-heritage-government-decree-2014 p-29cd8e834dfc71c7e1a90ca3 (context by lk-9328a9bd-46f1-4732-b4bb-3ae1d906db59)

```text
Het agentschap kan de eindverslagen van een onderzoek als vermeld in artikel 11.3.5, ontsluiten.
De minister kan met het oog op de ontsluiting nadere regels bepalen voor de vorm van de eindverslagen, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-1ed86bc489fcfbbe4bf57fa5 (cited by lk-997efe95-68dc-4667-8d2a-6208181c0ba1, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
In de volgende gevallen wordt er geen premie voor buitensporige opgravingskosten toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;
2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;
3° de opdrachtgever van het project behoort tot de vastgoedsector;
4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen.
```

### flemish-heritage-government-decree-2014 p-cb052cbe03d786e48850146d (cited by lk-997efe95-68dc-4667-8d2a-6208181c0ba1, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
Een premie voor buitensporige opgravingskosten kan worden toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet.
Om in aanmerking te komen voor een premie voor buitensporige opgravingskosten:
1° moet de archeologische opgraving uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de omschrijving in de archeologienota of nota waarvan akte genomen is;
2° mag de premienemer de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie.
```

### flemish-heritage-government-decree-2014 p-50ec3d7bdd948fc56bdb34e4 (context by lk-997efe95-68dc-4667-8d2a-6208181c0ba1)

```text
In de volgende gevallen wordt er geen premie voor archeologisch vooronderzoek met ingreep in de bodem toegekend bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;
2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;
3° de opdrachtgever van het project behoort tot de vastgoedsector;
4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-be397d9a2c7b83a769289244 (context by lk-997efe95-68dc-4667-8d2a-6208181c0ba1, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
Artikel 85. ( 01/01/2023 - ... )
Het besluit van de Vlaamse Regering van 10 oktober 2008 betreffende het financiële en materiële beheer van de dienst met afzonderlijk beheer Vlaams Instituut voor het Onroerend Erfgoed, gewijzigd door het besluit van de Vlaamse Regering van 1 juni 2012 wordt opgeheven.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-3da58d345204887cdccd5510 (cited by lk-997efe95-68dc-4667-8d2a-6208181c0ba1, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
Artikel 86. ( 01/01/2023 - ... )
Als het archeologierapport vóór 1 januari 2023 werd bezorgd, wordt de aanvraag voor een premie voor buitensporige opgravingskosten vermeld in artikel 11.7.2 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ce46be4facd1c609f4b68412 (context by lk-997efe95-68dc-4667-8d2a-6208181c0ba1, lk-a39c280a-9e1e-4a53-9004-990d59220bd7)

```text
Artikel 87. ( 01/01/2023 - ... )
Als de archeologienota of de nota vóór 1 januari 2023 werd gemeld voor aktename, wordt de aanvraag voor een premie voor archeologisch vooronderzoek met ingreep in de bodem vermeld in artikel 11.10.2 van het Onroerenderfgoedbesluit van 16 mei 2014 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-government-decree-2014 p-119ddcca6ba7ae1f2d2ebaf4 (context by lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
Op basis van het advies van het agentschap beslist de minister over de erkenning van de intergemeentelijke onroerenderfgoeddienst.
```

### flemish-heritage-government-decree-2014 p-4c3070287d6332dd4df57add (cited by lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
De erkende intergemeentelijke onroerenderfgoeddienst rapporteert over de uitvoering van zijn onroerenderfgoedbeleidsplan uiterlijk op 30 april van het tweede en het vijfde jaar van de lokale beleidscyclus, behalve als de aanvraag tot erkenning het jaar voordien werd ingediend.
Als de erkende intergemeentelijke onroerenderfgoeddienst een samenwerkingsovereenkomst als vermeld in artikel 10.1.1 heeft afgesloten, rapporteert de erkende intergemeentelijke onroerenderfgoeddienst, in afwijking van het eerste lid, conform de termijnen bepaald in die samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-49b4984aa0701d94703309c4 (context by lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
Als de intergemeentelijke onroerenderfgoeddienst niet voldoet aan de erkenningsvoorwaarden of aan de rapporteringsverplichtingen of als de rapportering manifest onduidelijk is of als de intergemeentelijke onroerenderfgoeddienst onvoldoende aantoont dat hij de vooropgestelde doelstellingen heeft nagestreefd, maakt de minister binnen een termijn van negentig dagen, die ingaat op de dag na de uiterste rapportagedatum vermeld in artikel 3.3.9, per beveiligde zending bezwaar bij de intergemeentelijke onroerenderfgoeddienst. De intergemeentelijke onroerenderfgoeddienst bezorgt, binnen een termijn van zestig dagen, die ingaat op de dag na de ontvangst van het bezwaar, de minister een aangepaste rapportering of een motiverende nota met de redenen waarom bepaalde engagementen niet zijn nagekomen.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-31655195145a0f4e0b2e61b2 (context by lk-a1b10115-2fae-4c13-9457-a6d185faefee, lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb, lk-e7db6b21-085d-41ea-b00b-a64df6aee25e, lk-1ab2f693-5651-4f3f-817e-6cbcd55ffd88)

```text
Artikel 91. ( 01/01/2023 - ... )
De bijkomende subsidiëring voor een intergemeentelijke onroerenderfgoeddienst vermeld in artikel 10.1.10, tweede lid, 3° van het Onroerenderfgoedbesluit van 16 mei 2014, zoals gewijzigd door het besluit van de Vlaamse Regering van 14 december 2018, vervalt vanaf het werkingsjaar dat een of meer onroerenderfgoedgemeenten binnen het werkingsgebied van de intergemeentelijke onroerenderfgoeddienst een subsidie ontvangen op basis van een samenwerkingsovereenkomst zoals vermeld in artikel 10.1.1, eerste lid, 1° van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-3cf81165dfd58070517cc72a (cited by lk-a1b10115-2fae-4c13-9457-a6d185faefee, lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb, lk-e7db6b21-085d-41ea-b00b-a64df6aee25e)

```text
Artikel 92. ( 01/01/2023 - ... )
Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ef22941f26e87e0ccd86ac9a (context by lk-a1b10115-2fae-4c13-9457-a6d185faefee, lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb, lk-e7db6b21-085d-41ea-b00b-a64df6aee25e)

```text
Artikel 93. ( 01/01/2023 - ... )
Het decreet van 10 juni 2022 tot wijziging van het Onroerenderfgoeddecreet van 12 juli 2013, wat betreft de uitvoering van de visienota lokaal erfgoedbeleid en de toekenning van beboetingsbevoegdheid aan de gewestelijke beboetingsentiteit treedt in werking op 1 januari 2023, met uitzondering van artikel 2, 2°, artikel 41, 42, 44, 2°, artikel 45, 46, 2°, 47, 48, 49, 50, 51 en 52 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-government-decree-2014 p-6ead9b535dee7b476e253736 (context by lk-a1b10115-2fae-4c13-9457-a6d185faefee)

```text
In dit besluit wordt verstaan onder:
1° behandelende agentschap: de instantie waarbij een aanvraag tot opmaak van een geïntegreerd beheersplan wordt ingediend, namelijk het agentschap of het Agentschap voor Natuur en Bos;
1° /1 beheersdienst: het agentschap of een andere Vlaamse administratieve overheid die ermee belast is de beheersovereenkomsten te sluiten en op te volgen;
2° beheersmaatregel: het werk, de dienst of de handeling die de zakelijkrechthouder of beheerder in het kader van een beheersovereenkomst verricht, laat verrichten of achterwege laat, afhankelijk van de beheersdoelstelling;
3° beheerspakket: een geheel van beheersmaatregelen die tegemoetkomen aan een specifieke beheersdoelstelling;
4° belanghebbende: de zakelijkrechthouder en de gebruiker van het onroerend goed, de zakelijkrechthouders van percelen die grenzen aan het onroerend goed, de gemeente of de provincie waarin het onroerend goed gelegen is, het agentschap en in voorkomend geval de leden van de beheerscommissie;
5° beleidsprioriteiten: de beleidsdoelstellingen die de Vlaamse Regering formuleert en waarbij ze, al dan niet met een subsidieregeling, de lokale besturen aanmoedigt of verplicht om binnen de geformuleerde doelstellingen een eigen lokaal beleid te voeren;
6° bijwerken: de bijkomende werken of diensten die, door niet voorzienbare omstandigheden, tijdens de uitvoering van goedgekeurde werken of diensten noodzakelijk blijken en niet vermeld zijn in de kostenraming op basis waarvan de erfgoedpremie werd toegekend;
7° Commissie: de Vlaamse Commissie Onroerend Erfgoed, vermeld in artikel 3.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
8° ...
9° discipline: een bepaald vakgebied, specialisme of beroep binnen de onroerenderfgoedsector;
9° /1 erfgoedgemeenschap: een gemeenschap die bestaat uit organisaties en personen die een bijzondere waarde hechten aan het onroerend erfgoed, en die dat onroerend erfgoed wil behouden en doorgeven aan de toekomstige generaties;
10° forfaitaire werkzaamheden: de werkzaamheden of diensten, opgenomen in een door de minister vastgestelde lijst, die op forfaitaire basis overeenkomstig de bedragen, vermeld in die lijst, in aanmerking komen voor de toekenning van een erfgoed- of onderzoekspremie;
10° /1 geïntegreerd beheersplan: een beheersplan waarin één gebiedsgerichte beheerplanning voor een onroerend erfgoed, voor erfgoedlandschappen, een natuurdomein of voor een ander terrein, beheerd ten behoeve van het natuurbehoud wordt vooropgesteld, en/of waarbij in geval van het overlappen van de verschillende beschermingsstatuten de verschillende beleidsdoelstellingen op elkaar worden afgestemd. Dat geïntegreerde beheersplan omvat steeds de verschillende beheerdoelstellingen en garandeert één afgestemde gebiedsgerichte visie binnen de geldende regelgeving;
11° gespecialiseerde werkzaamheden:
a) werken of diensten aan:
1) orgels, beiaarden, torenuurwerken, luiklokken;
2) historische instrumenten;
3) beeldhouwwerken of grafstenen;
4) panelen, schilderijen, muurschilderingen;
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-4307bba4e6b3180e441d2cee (cited by lk-a1b10115-2fae-4c13-9457-a6d185faefee, lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb, lk-e7db6b21-085d-41ea-b00b-a64df6aee25e)

```text
Artikel 94. ( 01/01/2023 - ... )
Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:
a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;
b) artikel 80 tot en met 84 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-d4e0a5aac38050c91ea89027 (context by lk-a1b10115-2fae-4c13-9457-a6d185faefee, lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb, lk-e7db6b21-085d-41ea-b00b-a64df6aee25e)

```text
Artikel 95. ( 01/01/2023 - ... )
```

### flemish-heritage-government-decree-2014 p-b8fa338279a7a83515644b12 (cited by lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a)

```text
§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
```

### flemish-heritage-government-decree-2014 p-e400b4feb485097dc06fd806 (cited by lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a)

```text
§2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring.
De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten.
De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten.
De projectsubsidie wordt gebruikt voor het doel waarvoor ze is toegekend. Eventuele ontvangsten die voortvloeien uit het gesubsidieerde project, worden integraal gebruikt om het project uit te voeren.
```

### flemish-heritage-government-decree-2014 p-00f9810c74fc1742a3ef2d40 (context by lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a)

```text
§3. De begunstigde van de projectsubsidie bezorgt voorafgaand aan de toekenning schriftelijk aan het agentschap een inhoudelijke beschrijving van het project, de omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project, een plan van aanpak en een financieel plan.
```

### flemish-heritage-government-decree-2014 p-be734c063d02f2506550a9ae (context by lk-a3fe7f5c-a4de-45b3-986d-35fdd425011a)

```text
...
```

### flemish-heritage-government-decree-2014 p-36d769862251ffbb050f7b50 (context by lk-a6010b72-2277-4e65-a5e6-b5186ace6219)

```text
De minister lanceert een projectoproep als vermeld in artikel 10.3.2, minstens op de website van het agentschap.
In de projectoproep bepaalt de minister al de volgende elementen:
1° het thema, de doelstellingen en de doelgroep van de oproep;
2° het subsidiepercentage;
3° het maximumbedrag van de subsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van de projecten;
6° het totaalbudget dat beschikbaar is om de oproep tot projectsubsidieaanvragen te financieren;
7° de deelnemingsvoorwaarden;
8° de beoordelingscriteria, eventueel aangevuld met bijkomende beoordelingscriteria zoals vermeld in artikel 10.3.8, tweede lid;
9° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijn voor het aanvraagdossier;
b) de dossiersamenstelling van de subsidieaanvraag;
c) de selectieprocedure, en in voorkomend geval, de samenstelling en de nadere regels voor de werking en de organisatie van de jury;
d) de uiterste datum van de selectiebeslissing vermeld in artikel 10.3.10;
e) de wijze van openbaarmaking van de geselecteerde projecten;
10° de eventuele nadere regels over:
a) de uitvoering van en de rapportage over de voortgang van het project en de termijn waarin het inhoudelijk en financiële eindrapport vermeld in artikel 10.3.13, moet worden ingediend;
b) het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-44b62fc537ca20622ba62e10 (cited by lk-a6010b72-2277-4e65-a5e6-b5186ace6219)

```text
Uiterlijk vóór de indieningstermijn in de projectoproep is verstreken, dient de aanvrager schriftelijk of via het daarvoor voorziene digitale platform een aanvraagdossier in bij het agentschap.
Het aanvraagdossier bevat al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een inhoudelijke beschrijving van het project, die al de volgende gegevens bevat:
a) een omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project;
b) een omschrijving van een of meer doelgroepen;
c) een uitwerking van de doelstellingen en de visie van het project in functie van de beoogde meerwaarde voor de doelgroep(en);
3° een motivatie waaruit blijkt dat het project voldoet aan de deelnemingsvoorwaarden, het thema en de doelstellingen vermeld in de projectoproep;
4° een plan van aanpak, dat al de volgende gegevens bevat:
a) de totale uitvoeringstermijn van het project;
b) een stappenplan met timing en opgave van de verschillende fasen, de beoogde tussentijdse resultaten en de mijlpalen van het project;
c) de uitvoerders van het project en de personen of organisaties die erbij betrokken zijn of zullen worden in functie van hun bijdrage in de verschillende fasen;
5° een financieel plan, dat al de volgende gegevens bevat:
a) de hoofdlijnen van de begroting voor het project;
b) een raming van de benodigde personeels- en werkingsmiddelen;
c) de financieringswijze van alle kosten die inherent zijn aan het project;
d) de opgave van subsidies die al zijn verkregen, of die nog te verwachten of nog aan te vragen zijn, en die de aanvrager op grond van andere wetgeving of reglementering dan dit besluit heeft verkregen of kan verkrijgen, en welke andere actoren het project mee bekostigen.
Het agentschap gaat na of het aanvraagdossier alle elementen, vermeld in het tweede lid, bevat en of de aanvraag voldoet aan de deelnemingsvoorwaarden vermeld in de projectoproep. Als het agentschap vaststelt dat de aanvraag niet alle elementen vermeld in het tweede lid bevat, kan het agentschap de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. In de projectoproep vermeld in artikel 10.3.2, kan de termijn bepaald worden waarin het agentschap om ontbrekende gegevens of documenten kan verzoeken.
Als de aanvrager nalaat de ontbrekende gegevens of documenten in te dienen binnen de termijn vermeld in het verzoek tot aanvulling, vermeld in het derde lid of niet voldoet aan de deelnemingsvoorwaarden, wordt de aanvraag onontvankelijk verklaard . Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-government-decree-2014 p-98c6f44056d44dea4cedb7bf (context by lk-a6010b72-2277-4e65-a5e6-b5186ace6219)

```text
De ontvankelijke projectvoorstellen worden beoordeeld op basis van de volgende criteria:
1° de inhoudelijke kwaliteit van het project;
2° de bijdrage van het project aan de vergroting van het maatschappelijke draagvlak voor de erfgoedzorg en de positieve impact op de beoogde doelgroep of doelgroepen;
3° de maatschappelijke relevantie van het project en de voorbeeldfunctie van het project;
4° de kwaliteit van de organisatiestructuur en het projectmanagement;
5° de financiële haalbaarheid van het project.
De minister kan in de projectoproep de criteria verduidelijken of bijkomende criteria bepalen over het thema, de doelstellingen en de doelgroep van de oproep. De minister kan in de projectoproep daarvoor eventuele bijkomende bewijsdocumenten bepalen die deel uitmaken van het aanvraagdossier.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-576f7b8ec00a882e8d499a04 (context by lk-a6010b72-2277-4e65-a5e6-b5186ace6219, lk-d76bd5d6-b22a-456b-a46f-b7de8f372739)

```text
Art. 29. Aan artikel 9 van hetzelfde besluit wordt een zesde lid toegevoegd, dat luidt als volgt:
"In afwijking van het eerste en tweede lid kan de samenwerkingsovereenkomst voor bijzondere opdrachten als vermeld in artikel 6, tweede lid van het decreet van 23 november 2023 specifieke subsidiepercentages en subsidiabele en niet-subsidiabele kosten bepalen.".
HOOFDSTUK 4. - Slotbepalingen
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-7dd6385670316275e32659bc (cited by lk-a6010b72-2277-4e65-a5e6-b5186ace6219, lk-d76bd5d6-b22a-456b-a46f-b7de8f372739)

```text
Art. 30. Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing.
```

### flemish-heritage-government-decree-2014 p-74b10038dce24cfd9db04557 (cited by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb, lk-e7db6b21-085d-41ea-b00b-a64df6aee25e)

```text
Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie.
Het agentschap brengt de erkende intergemeentelijke onroerenderfgoeddienst schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-798bdbf3d81c48168e9818bb (cited by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb, lk-e7db6b21-085d-41ea-b00b-a64df6aee25e)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende intergemeentelijke onroerenderfgoeddienst waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.12;
4° de rapporteringsverplichtingen met het oog op de driejaarlijkse evaluatie, vermeld in artikel 10.1.13;
5° een afsprakennota met de te bereiken doelstellingen;
6° de uiterste indieningsdata voor het tussentijds inhoudelijk rapport en het inhoudelijk eindrapport vermeld in artikel 10.1.13.
```

### flemish-heritage-government-decree-2014 p-703e5af54f6932e46926809c (context by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
De jaarlijkse subsidie bedraagt 120.000 euro en omvat personeelsmiddelen voor eigen personeel.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-f0e19be061680559dd408790 (context by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Artikel 49. ( 01/01/2026 - ... )
In artikel 10.1.8 van hetzelfde besluit, gewijzigd bij besluit van de Vlaamse Regering van 14 december 2018 wordt het eerste lid vervangen door wat volgt:
"Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie.".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-b44c23cdf510e2307dde0886 (cited by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Artikel 50. ( 01/01/2026 - ... )
In artikel 10.1.9 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 14 december 2018, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt de datum "15 oktober" vervangen door de datum "1 november";
2° in het tweede lid wordt een punt 6° toegevoegd, dat luidt als volgt:
"6° de uiterste indieningsdata voor het tussentijds inhoudelijk rapport en het inhoudelijk eindrapport vermeld in artikel 10.1.13".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-f8829b57b2e8fdae18d88b65 (context by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Artikel 51. ( 01/01/2026 - ... )
```

### flemish-heritage-government-decree-2014 p-07165031a254463291158cde (context by lk-d76bd5d6-b22a-456b-a46f-b7de8f372739)

```text
De minister beslist uiterlijk op de datum vermeld in de projectoproep welke projecten geselecteerd zijn. Het agentschap brengt de indieners van de projectvoorstellen schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing van de minister.
Aan de geselecteerde projecten kent de minister een projectsubsidie toe.
De beslissing tot toekenning van een projectsubsidie bevat al de volgende elementen:
1° het maximale subsidiebedrag voor het project;
2° de uitvoeringstermijn en de uiterste startdatum van het project;
3° de termijn vermeld in de projectoproep waarin het inhoudelijke en financiële eindrapport vermeld in artikel 10.3.13 moet worden ingediend;
4° de eventuele specifieke voorwaarden voor de uitvoering van het project;
5° de eventuele specifieke modaliteiten over het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-8ea9f458f1f09c736dcf97b5 (cited by lk-d76bd5d6-b22a-456b-a46f-b7de8f372739)

```text
Voor de projectsubsidies vermeld in artikel 10.3.2 van dit besluit gelden de volgende regels over voorafgaande controle als vermeld in artikel 71, §3, van het Besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019:
1° voor de beslissing tot lancering van een projectoproep vermeld in artikel 10.3.6 is het voorafgaande advies van Inspectie van Financiën vereist;
2° voor de projectsubsidie vermeld in artikel 10.3.10, tweede lid, is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van de Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger dan 500.000 euro is.
```

### flemish-heritage-government-decree-2014 p-3078ae4cf23f00e2a7b9c3b8 (context by lk-d76bd5d6-b22a-456b-a46f-b7de8f372739)

```text
De begunstigde van de projectsubsidie brengt het agentschap schriftelijk op de hoogte van de start van het project en, in voorkomend geval, de te rapporteren mijlpalen van het project als vermeld in de projectoproep. In de beslissing tot toekenning van de projectsubsidie kunnen specifieke modaliteiten over de rapportage over het project worden bepaald.
```

### flemish-heritage-government-decree-2014 p-9cf4d27a0f8726370bccb463 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
...
```

### flemish-heritage-government-decree-2014 p-529aad8212086a9a778037f1 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De erfgoedpremie kan worden aangevraagd volgens twee procedures:
1° de standaardprocedure, waarbij maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie;
2° de procedure via oproep, waarbij de werkelijke, aanvaarde, kostenraming in aanmerking wordt genomen voor de berekening van de erfgoedpremie en waarbij de premienemer na toekenning ervan de werkzaamheden moet gunnen en de offertes moet indienen bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-80513826d57eb928397caffd (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De erfgoedpremie wordt berekend op basis van de aanvaarde kostenraming. Bij de standaardprocedure, vermeld in onderafdeling 8 en 9, wordt maximaal 250.000 euro, exclusief btw, van de aanvaarde kostenraming in aanmerking genomen.
De minister kan na mededeling aan de Vlaamse Regering beslissen om het maximale bedrag van de aanvaarde kostenraming, vermeld in het eerste lid, te verlagen. Het bedrag van de aanvaarde kostenraming kan niet lager zijn dan 50.000 euro, exclusief btw. De verlaging is van onbepaalde duur en geldt totdat de minister die opheft of wijzigt. Voor ontvankelijke premieaanvragen die ingediend zijn vóór de beslissing tot verlaging of wijziging, wordt het bedrag van de maximale aanvaarde kostenraming toegepast dat gold voor de verlaging of wijziging.
```

### flemish-heritage-government-decree-2014 p-d9c2c16004c48336cd251d0d (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Na afloop van de werken of diensten bezorgt de premienemer het agentschap een gedocumenteerd overzicht van de uitgevoerde werken of diensten en vraagt hij schriftelijk of via het daarvoor voorziene digitale platform de uitbetaling van de premie. De premienemer voegt bij de aanvraag in voorkomend geval de nodige betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de premie, volledig betaald zijn.
Na controle van de ingediende stukken en van de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1b1d244964c072d9c121ce92 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De opbouw van reserve met de werkingssubsidie, vermeld in artikel 10.1.44 van dit besluit, gebeurt conform artikel 72 van het besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019.
```

### flemish-heritage-government-decree-2014 p-f4a8fd9f820797d657e666aa (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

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

### flemish-heritage-government-decree-2014 p-1215e3a1308454601fa32964 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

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

### flemish-heritage-government-decree-2014 p-2177b6017a1ad215767bc56c (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De werken en diensten waarvoor een erfgoedpremie via oproep wordt gevraagd, mogen pas worden gestart na de toekenning van de premie op straffe van verlies ervan.
```

### flemish-heritage-government-decree-2014 p-32fd83054b57e561b74ae892 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Een preselectiedossier als vermeld in artikel 11.2.27/5, komt in aanmerking voor een toekenning van een erfgoedpremie via oproep als het voldoet aan de volgende deelnemingsvoorwaarden:
1° het preselectiedossier is tijdig ingediend en bevat de documenten vermeld in artikel 11.2.27/5;
2° het project valt binnen het thema, de doelstelling en de doelgroep van de oproep;
3° het project wordt uitgevoerd binnen de termijn bepaald in de oproep;
4° de aanvaardbare kostenraming is gelijk aan of hoger dan het minimumbedrag bepaald in de oproep.
In de oproep kan de minister de deelnemingsvoorwaarden verduidelijken, of bijkomende voorwaarden opnemen. Hij kan daarvoor eventuele bijkomende bewijsdocumenten bepalen in de dossiersamenstelling die is opgenomen in de oproep, vermeld in artikel 11.2.27/2, tweede lid.
```

### flemish-heritage-government-decree-2014 p-2a3cdafc49a635ea3b7de903 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De preselectiedossiers, vermeld in artikel 11.2.27/5, die voldoen aan de deelnemingsvoorwaarden worden voor advies voorgelegd aan een jury.
In de oproep bepaalt de minister de nadere regels over de selectieprocedure, de samenstelling, de werking en de organisatie van de jury. De jury bestaat uit erfgoedspecialisten of specialisten over niet-erfgoedgerelateerde aspecten. Minstens de helft van de leden van de jury behoort niet tot het agentschap.
Het advies bevat minstens een evaluatie per preselectiedossier op basis van de beoordelingscriteria en een rangschikking van de projecten.
De jury beoordeelt de preselectiedossiers op basis van minstens de volgende beoordelingscriteria:
1° de kwaliteit van het concept en de visie die aan de basis liggen van het project algemeen en binnen het thema van de oproep;
2° de kwaliteit van de uitvoering;
3° de maatschappelijke meerwaarde die de uitvoering van het project genereert;
4° het duurzame karakter;
5° de voorbeeldfunctie van het project algemeen en binnen het thema van de oproep;
6° de mate waarin het project bijdraagt tot innovatie binnen de onroerenderfgoedzorg;
7° de financiële en organisatorische haalbaarheid van het project.
In de oproep bepaalt de minister het gewicht van de criteria en kan hij criteria verduidelijken of bijkomende criteria opnemen. Hij kan daarvoor eventuele bijkomende bewijsdocumenten bepalen in de dossiersamenstelling in de oproep, vermeld in 11.2.27/2, tweede lid.
```

### flemish-heritage-government-decree-2014 p-87004910a82fcf2a1e863270 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Er kan voor cultuurgoederen alleen een erfgoedpremie worden toegekend voor het behoud en het beheer ervan en voor werkzaamheden eraan als ze integrerend deel uitmaken van een beschermd monument en uitdrukkelijk zijn opgenomen in een besluit tot definitieve bescherming of in een goedgekeurd beheersplan.
```

### flemish-heritage-government-decree-2014 p-b9ff0c2fda25ee176a8890ea (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De erfgoedpremie bedraagt 40 % van de aanvaarde kostenraming, exclusief btw.
```

### flemish-heritage-government-decree-2014 p-da82019de8efe7b13f5c36e0 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De premienemer voert de aangevraagde werken volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

### flemish-heritage-government-decree-2014 p-8a7a49bdc140e03c56767424 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De minister wijst onder de laureaten een of meerdere winnaars aan van de Onroerenderfgoedprijs. De minister bepaalt in het wedstrijdreglement het aantal winnaars.
De minister kent aan de winnaar, bovenop het bedrag vermeld in artikel 9.1.3, tweede lid, een bedrag toe van 12.500 euro.
```

### flemish-heritage-government-decree-2014 p-d77919e2dd92b0c4e63bd22f (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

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

### flemish-heritage-government-decree-2014 p-e852d30840138a812c833e22 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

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

### flemish-heritage-government-decree-2014 p-642c44062755c9113d630f8b (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Een premienemer kan voor werken of diensten waarvoor een erfgoedpremie wordt aangevraagd een beroep doen op gespecialiseerde opleidingscentra of instellingen die zorgen voor de opleiding of tewerkstelling van werkzoekenden. De erfgoedpremie wordt in dat geval bepaald op basis van de bedragen vermeld in de door de minister vastgestelde lijst met forfaitaire werkzaamheden, of wordt berekend op basis van de aankoopprijs van materialen of de huurprijs van toestellen en stellingen.
```

### flemish-heritage-government-decree-2014 p-7325e8e5d016e5634481ffb2 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
§ 1. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend als het goed, waarvoor de premie wordt aangevraagd, gedurende de periode van zes jaar voor de aanvraag en de periode tussen de aanvraag en de toekenning van de premie, aantoonbaar consequent en kwaliteitsvol is onderhouden.
De premienemer voegt daarvoor bij de aanvraag een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode van zes jaar die voorafgaat aan de aanvraag.
```

### flemish-heritage-government-decree-2014 p-01d03c028596980b0e05e7b0 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
§ 2. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor werken of diensten aan beschermde goederen of erfgoedlandschappen:
1° die uitgevoerd worden door of in opdracht van een stichting of vereniging met rechtspersoonlijkheid die het herstel en beheer van beschermde goederen of erfgoedlandschappen tot doel heeft;
2° waarvan minstens de helft van de gebouwde onroerende goederen in het beheer van die stichting of vereniging met rechtspersoonlijkheid beschermd is;
3° en waarbij het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk is toegewezen aan die stichting of vereniging met rechtspersoonlijkheid .
```

### flemish-heritage-government-decree-2014 p-24554707c56825446098b599 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
§ 3. Een premie van 20% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor werken of diensten die gericht zijn op een verbeterde inhoudelijke of fysieke ontsluiting van het erkende open erfgoed of het onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, op voorwaarde dat het gaat om ingrepen aan de locatie zelf en in de mate dat het eindproduct een fysiek en permanent karakter heeft.
```

### flemish-heritage-government-decree-2014 p-c365593bfe7aae58948ea4f0 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De premienemer voert de werken of diensten volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

### flemish-heritage-government-decree-2014 p-fedab75a910afb93fca6aec5 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Een aanvraag van een erfgoedpremie voor het beheer van of voor werkzaamheden aan een orgel kan alleen in overweging worden genomen als de voorgestelde werken of diensten passen in een duidelijk bestemmings- of herbestemmingsplan voor het gebouw waarin het orgel zich bevindt. Bovendien moet de aanvrager aantonen dat het orgel op regelmatige basis zal worden bespeeld.
Alleen werken of diensten die gericht zijn op het opnieuw bespeelbaar maken of het bespeelbaar houden van het orgel komen in aanmerking voor een erfgoedpremie.
Werken of diensten aan een orgel dat dateert van na de Eerste Wereldoorlog komen niet in aanmerking voor een erfgoedpremie, tenzij het orgel zich in een beschermd monument bevindt en expliciet vermeld wordt in het besluit tot definitieve bescherming of in het goedgekeurde beheersplan.
```

### flemish-heritage-decree-2013 p-1b566d6c40db3b1ec5fca8f6 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
Iedereen die voor eigen rekening of als tussenpersoon een beschermd goed verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de hieraan verbonden publiciteit dat het onroerend goed beschermd is en de rechtsgevolgen die aan de bescherming verbonden zijn.
De Vlaamse Regering kan de nadere regels vaststellen voor de vorm en de modaliteiten van de vermeldingen in de publiciteit en voor de vrijstelling van deze bepalingen voor bepaalde vormen van publiciteit.
```

### flemish-heritage-decree-2013 p-c5908b76ff9c36840f2f3371 (cited by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De premies van het Vlaamse Gewest bedragen minstens 40% van de kostprijs van de voor financiële ondersteuning in aanmerking komende beheersmaatregelen, werkzaamheden of diensten aan of in beschermde goederen en erfgoedlandschappen.
De Vlaamse Regering bepaalt de nadere regels hiervoor en bepaalt de gevallen waarin een verhoogd premiepercentage of een aanvullende premie kan toegekend worden.
```

### flemish-heritage-decree-2013 p-940f1cd9c5643c81d8c38e83 (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
De bekrachtiging van een archeologienota of een nota overeenkomstig de bepalingen die golden voor de datum van de inwerkingtreding van dit artikel, wordt gelijkgesteld met een aktename van een gemelde archeologienota of nota.
```

### flemish-heritage-government-decree-2014 p-ceb0692427a7f212f24e3c8b (context by lk-e6478aad-e570-43d9-933f-c5af3f683152)

```text
...
```

### flemish-heritage-government-decree-2014 p-93af13f9cfe0bdeea42077d5 (context by lk-e7db6b21-085d-41ea-b00b-a64df6aee25e)

```text
De subsidieaanvraag bevat minstens de volgende elementen:
1° een actueel onroerenderfgoedbeleidsplan. Dat onroerenderfgoedbeleidsplan richt zich op de volledige looptijd van de samenwerkingsovereenkomst en omvat ook een actuele omgevingsanalyse;
2° een meerjarenbegroting waarin alle verwachte kosten en opbrengsten van de erkende intergemeentelijke onroerenderfgoeddienst opgenomen zijn, met vermelding van de bijdragen van de gemeenten die ervan deel uitmaken, vermeld in artikel 10.1.3, eerste lid, 2° ;
3° een document waarin minstens al de volgende vragen worden beantwoord:
a) welke expertise binnen de erkende intergemeentelijke onroerenderfgoeddienst aanwezig is;
b) welke initiatieven voor draagvlakverbreding worden genomen;
c) in voorkomend geval, op welke wijze de ondersteuning van erkende onroerenderfgoedgemeenten binnen het werkingsgebied zal worden aangepakt.
Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website. Als de aanvrager gelijktijdig een erkenning als intergemeentelijke onroerenderfgoeddienst en een subsidie aanvraagt, voegt hij de elementen, vermeld in het eerste lid, bij het modelformulier, vermeld in artikel 3.3.3.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-8d3fc0bc3a7ad6aa5254d4c0 (context by lk-1ab2f693-5651-4f3f-817e-6cbcd55ffd88)

```text
Artikel 89. ( 01/01/2023 - ... )
Onroerenderfgoedgemeenten die erkend zijn voor de inwerkingtreding van dit besluit of een erkenning aanvragen in 2023, stellen in afwijking van artikel 3.2.1, eerste lid, 10° binnen een jaar na de inwerkingtreding van dit besluit een gemeentelijke verbalisant onroerend erfgoed aan.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-f1d86b3ab59316d60b44535f (cited by lk-1ab2f693-5651-4f3f-817e-6cbcd55ffd88)

```text
Artikel 90. ( 01/01/2023 - ... )
Vanaf 1 januari 2023 worden de subsidies vermeld in artikel 10.1.10 die worden toegekend op basis van samenwerkingsovereenkomsten die zijn afgesloten vóór 2026, jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar voor de vastlegging van de subsidie met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022.
```

### flemish-housing-code-government-decree-2021 p-bb91f6ed55f4cdc5f47e27bb (context by lk-7078dd45-3882-440a-8be8-aeb8b42583e6)

```text
§2. De werkzaamheden worden hierna limitatief opgesomd in de volgende categorieën:
1° dakrenovatie:
a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010;
b) de afbraak van dakstructuren en de vervanging door draagkrachtige elementen;
c) de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak;
d) het aanbrengen van een onderdak bij hellende daken en de waterdichte bedekking;
e) de behandeling van houten dakstructuren tegen zwammen en insecten;
f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;
g) het vervangen en plaatsen van dakgoten en afvoerpijpen;
2° buitenmuurrenovatie:
a) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°, van het Energiebesluit van 19 november 2010;
b) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010;
c) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010;
d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);
e) de verwijdering van asbesthoudende gevelbekleding;
f) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;
g) de afwerking van buitenmuren met gevelsteen, gevelbekleding of bepleistering in materialen die daar speciaal voor bestemd zijn, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b);
h) ...;
i) ...;
j) ...;
```

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (cited by lk-7078dd45-3882-440a-8be8-aeb8b42583e6)

```text
3° renovatie van buitenschrijnwerk:
a) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010;
b) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;
c) de afbraak van borstweringen of balustrades bij lage ramen en de plaatsing van nieuwe borstweringen of balustrades bij lage ramen;
d) de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010 in het bestaande buitenschrijnwerk;
4° renovatie van vloeren en funderingen:
a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010;
b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a);
c) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt a);
d) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;
e) ...;
f) ....
5° voorbereiding in functie van isolatie:
a) de behandeling van muren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met de producten die de muur waterdicht maken;
b) de behandeling van muren tegen kelder- of huiszwam;
c) de behandeling van draagvloeren tegen zwammen en insecten;
d) de behandeling van ondergrondse muren tegen insijpelend vocht;
6° voorbereidingswerken in functie van elektriciteit en sanitair:
a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;
b) het vervangen van de leidingen van de centrale verwarming waaronder ook vloer- of wandverwarming;
```

### flemish-housing-code-government-decree-2021 p-1459c0367d2506cff31218ce (cited by lk-7078dd45-3882-440a-8be8-aeb8b42583e6)

```text
c) sanitaire uitrusting: het vernieuwen van leidingen en afvoeren;
7° sanitaire toestellen:
a) de vernieuwing van de bestaande sanitaire toestellen of de plaatsing van maximaal één douche, één ligbad, twee wastafels en één wc, als die nog niet aanwezig zijn in de woning;
b) het plaatsen en vervangen van een regenwaterinstallatie;
8° binnenrenovatie:
a) de afbraak van binnenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien;
b) de afbraak en opbouw van draagkrachtige vloerelementen en dekvloeren tussen de woonverdiepingen;
c) de natte of droge bepleistering op de binnenmuren, de binnenkant van de buitenmuren met gips-, kalk- en leembepleistering, de onderkant van draagvloeren en de onderkant van de dakstructuren;
d) het plaatsen van vaste trappen in de woning zodat de verbinding tussen de verdiepingen veilig beloopbaar is, met inbegrip van het plaatsen van leuningen en borstweringen.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°.
Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:
1° aan de luchttoevoereisen vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
2° aan de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat aan de eisen vermeld in het vierde lid is voldaan.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het eerste lid, moeten voldoen.
```

### flemish-housing-code-government-decree-2021 p-9bce90d1d83e76fdcab6ad29 (context by lk-7078dd45-3882-440a-8be8-aeb8b42583e6)

```text
§3. De werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en met g), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als:
1° ze samen worden uitgevoerd met de dakisolatie, vermeld in paragraaf 2, eerste lid 1°, a) en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, worden uitgevoerd aan hetzelfde constructieonderdeel van de premiewoning zodat dit constructieonderdeel voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010;
2° ze samen worden uitgevoerd met de zoldervloerisolatie, vermeld in paragraaf 2, eerste lid, 1°, a), en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en g), betrekking hebben op het constructieonderdeel dat de geïsoleerde zoldervloer die voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010, omhult.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 3°, c), komen alleen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 1, eerste lid, 3°, a) of d).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a).
```

### flemish-integral-water-policy-decree-2018-codified p-3b84570554dbd2835884b4b0 (context by lk-84133a1c-d40c-4a0c-886d-54385754537d)

```text
ART 2.6.2.1. (vanaf 2023-01-23)
```

### flemish-integral-water-policy-decree-2018-codified p-638b4e6340bf9254e701d353 (cited by lk-84133a1c-d40c-4a0c-886d-54385754537d)

```text
§1. De Vennootschap sluit in het kader van de aan haar toevertrouwde taken, vermeld in artikel 2.6.1.1.1., §2, en onder toezicht van de Vlaamse Milieumaatschappij, een saneringscontract met de exploitant op vraag van de exploitant zelf of wanneer dit als bijzondere voorwaarde in haar lozings- of omgevingsvergunning werd opgenomen en de exploitant aldus verplicht is een saneringscontract te sluiten.
Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
De lozing kan permanent of tijdelijk van aard zijn, maar vindt steeds plaats gedurende een op voorhand vastgelegde periode en is niet het gevolg van een calamiteit als vermeld in artikel 2.6.2.2., §1, tweede lid.
Het afvalwater kan afkomstig zijn van het water geleverd door een openbare watervoorzieningsmaatschappij of van een eigen waterwinning.
```

### flemish-integral-water-policy-decree-2018-codified p-e00d013f49a9c02a4fff279b (cited by lk-84133a1c-d40c-4a0c-886d-54385754537d, lk-f4ff0585-e539-444d-b3df-56ce82860601)

```text
§2. Het afvalwater dat het voorwerp uitmaakt van dit saneringscontract:
1° is niet afkomstig uit huishoudelijke activiteiten. Het omvat dus alle afvalwater afkomstig van activiteiten als vermeld in de bijlage 5, met uitzondering van de activiteit 56 « lozingen uit huishoudelijke activiteiten »;
2° en wordt geloosd in:
a) een openbare riolering aangesloten op een operationele openbare rioolwaterzuiveringsinstallatie;
b) een operationele openbare rioolwaterzuiveringsinstallatie via een bestaande privaatrechtelijke of ten laste van de vergunde exploitant aan de Vennootschap voor uitvoering opgedragen toevoerleiding;
c) een openbare riolering waarvan de aansluiting op een operationele of overeenkomstig artikel 2.6.1.1.1., §2 ter uitvoering aan de Vennootschap opgedragen openbare waterzuiveringsinstallatie is voorzien op basis van het zoneringsplan, vermeld in artikel 10.2.3, §1, 20°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, geldig op 1 januari van het jaar in kwestie;
3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
```

### flemish-integral-water-policy-decree-2018-codified p-1d07296aa7072abb39b834fb (cited by lk-84133a1c-d40c-4a0c-886d-54385754537d, lk-f4ff0585-e539-444d-b3df-56ce82860601)

```text
§3. De Vlaamse Regering legt nadere regels vast inzake:
1° de vorm van de saneringscontracten, dit op voorstel van de Vlaamse Milieumaatschappij;
2° de voorwaarden voor het sluiten van een contract indien dit niet verplicht is in de lozings- of omgevingsvergunning;
3° de te volgen procedure voor het sluiten van een saneringscontract;
4° de inhoudelijke vermeldingen van het contract;
5° de verwerkbaarheid van het afvalwater op een rioolwaterzuiveringsinstallatie.
Hierbij zullen de bepalingen van het contract inhoudelijk minstens bevatten:
1° in hoofde van de Vennootschap, een opsomming en de berekeningswijze van de specifieke investeringskosten of exploitatiekosten, noodzakelijk voor de verwerking van het afvalwater;
2° de meldingsprocedure voor de lozing;
3° een tijdschema van de geplande lozing en de vuilvrachten die conform de vergunning verwerkt kunnen worden;
4° voor lozingen ten gevolge van een bronbemaling de wijze waarop de vergoeding V berekend wordt.
```

### flemish-sewage-plant-discharge-decree-2014 p-29361e8d12a648e6f96c6f0a (context by lk-84133a1c-d40c-4a0c-886d-54385754537d, lk-f4ff0585-e539-444d-b3df-56ce82860601)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-sewage-plant-discharge-decree-2014 p-c19928d3461a2b074766f8d5 (cited by lk-84133a1c-d40c-4a0c-886d-54385754537d, lk-f4ff0585-e539-444d-b3df-56ce82860601)

```text
In dit besluit wordt verstaan onder:
1° de minister: de Vlaamse minister, bevoegd voor het leefmilieu;
2° dag: kalenderdag;
3° kennisgeving: een schriftelijke mededeling die gedaan kan worden door middel van een aangetekende brief met ontvangstbewijs of door afgifte tegen ontvangstbewijs;
4° het decreet van 18 juli 2003: het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
5° VLAREM I: het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning;
6° VLAREM II: het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
7° het besluit van de Vlaamse Regering van 28 juni 2002: het besluit van de Vlaamse Regering van 28 juni 2002 tot uitvoering van het titel IV, hoofdstuk II en titel V, hoofdstuk IV van het decreet van 18 juli 2003;
8° de VMM: de Vlaamse Milieumaatschappij, vermeld in artikel 10.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
9° de economische toezichthouder: de instantie die belast is met het economische toezicht, vermeld in artikel 10.2.3, § 1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
10° de nv Aquafin: de naamloze vennootschap, vermeld in artikel 2.6.1.1.1., § 1, van het decreet van 18 juli 2003;
11° de toezichthouder, bevoegd voor milieuhandhaving: de toezichthouder die bevoegd is voor milieuhandhaving, vermeld in artikel 12, 1°, van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
12° vergunning: een lozings- of omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, respectievelijk verleend overeenkomstig het decreet van 18 juli 2003 of het decreet van 25 april 2014 betreffende de omgevingsvergunning, of het bodemsaneringsattest ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
13° bedrijfsafvalwater: alle afvalwater dat niet afkomstig is van huishoudelijke activiteiten als vermeld als hoofdactiviteit met nummer 56 in de bijlage bij de wet van 26 maart 1971;
14° saneringscontract: het contract, vermeld in artikel 2.6.2.1. en 2.6.2.2 van het decreet van 18 juli 2003 inzake de sanering van afvalwater dat niet afkomstig is van huishoudelijke activiteiten;
15° permanente lozing: de lozing van afvalwater overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.1 van het decreet van 18 juli 2003,dat afkomstig is uit normale bedrijfsactiviteiten gedurende de volledige en in principe ononderbroken looptijd van de vergunning voor exploitanten die het hele jaar door actief zijn, of tijdens de periodes van activiteit voor de exploitanten die slechts een gedeelte van het jaar activiteiten ontwikkelen;
16° tijdelijke lozing: de lozing van afvalwater overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.1 van het decreet van 18 juli 2003, dat afkomstig is uit normale bedrijfsactiviteiten gedurende al dan niet periodieke korte of middellange periodes als vermeld in de vergunning van de exploitant en die verschillend is van een permanente lozing;
17° de noodlozing: de lozing overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.2 van het decreet van 18 juli 2003;
18° de bronbemaling: bemaling die technisch noodzakelijk is voor de verwezenlijking van bouwkundige werken of de aanleg van openbare nutsvoorzieningen als vermeld in subrubriek 53.2 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
19° RWZI: openbare rioolwaterzuiveringsinstallatie voor de behandeling van afvalwater dat aangevoerd wordt via openbare riolen of collectoren als vermeld in de rubriek 3.6.4 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en overeenkomstig de beheersovereenkomst, vermeld in artikel 2.6.1.1.1, § 2, van het decreet van 18 juli 2003, die geëxploiteerd wordt door de nv Aquafin ter uitvoering van de beleidstaken, vermeld in hoofdstuk 2.3 van VLAREM II;
```

### flemish-sewage-plant-discharge-decree-2014 p-e9b2d9d0210027c2d8f09d24 (context by lk-84133a1c-d40c-4a0c-886d-54385754537d, lk-f4ff0585-e539-444d-b3df-56ce82860601)

```text
20° RWZI restcapaciteit: de overblijvende capaciteit als de RWZI-ontwerpcapaciteit groter is dan de minimale capaciteit die noodzakelijk is voor de behandeling van het aangevoerde huishoudelijk (stedelijk) afvalwater;
21° capaciteit van de biologische straat: het debiet per dag (m3/d) waarvoor de biologische straat van de RWZI gedimensioneerd is, zonder rekening te houden met de piekfactordie de discontinue aanvoer van huishoudelijk afvalwater in rekening brengt (zijnde 1,714, namelijk Q24u/Q14u);
22° Qverg: het vergunde dagdebiet (m3/d) dat door de exploitant geloosd mag worden;
23° verdund afvalwater: afvalwater waarvan de biologische zuurstofvraag (BZV) gemiddeld lager is dan 100 mg/l.
```

### flemish-integral-water-policy-decree-2018-codified p-1c113466c7756898300f6c66 (context by lk-f4ff0585-e539-444d-b3df-56ce82860601)

```text
ART 2.6.2.2. (vanaf 2023-01-23)
```

### flemish-sewage-plant-discharge-decree-2014 p-30714ca56bbea108fc0ca32f (context by lk-f4ff0585-e539-444d-b3df-56ce82860601)

```text
§ 2. De andere bedrijfsafvalwaters kunnen in principe, als de werking van de RWZI of het transport naar de RWZI niet wordt verstoord, geloosd worden op een RWZI.
```

### flemish-sewage-plant-discharge-decree-2014 p-372b3947e7a60414a5d54bf8 (cited by lk-f4ff0585-e539-444d-b3df-56ce82860601)

```text
In geval van een bronbemaling bevat het saneringscontract de berekeningswijze van de vergoeding V, vermeld in artikel 2.6.2.1, § 3, van het decreet van 18 juli 2003.
```

### flemish-sewage-plant-discharge-decree-2014 p-c194e50f0fa976b713d6fec6 (context by lk-f4ff0585-e539-444d-b3df-56ce82860601)

```text
Het saneringscontract beschrijft de berekeningswijze van de vergoeding voor de sanering van het geloosde bedrijfsafvalwater tijdens de noodlozing en de tarieven van de administratieve kosten en de specifieke exploitatiekosten. De vergoeding wordt berekend op basis van het geloosde bedrijfsafvalwater tijdens de noodlozing of, bij gebrek daaraan, op basis van het ongezuiverde bedrijfsafvalwater. De duur en frequentie van de noodlozing worden in rekening gebracht via een progressief tarief. De vergoeding bedraagt maximaal het bedrag van de heffing overeenkomstig artikel 4.2.2.1.10, § 1, van het decreet van 18 juli 2003. Naast de vergoeding kunnen, als dat van toepassing is, administratieve kosten of specifieke exploitatiekosten aangerekend worden.
Het saneringscontract vermeldt de wijze van de facturatie van de vergoeding voor de sanering van het geloosde bedrijfsafvalwater tijdens de noodlozing, van de administratieve kosten en van de specifieke exploitatiekosten aan de exploitant.
Als er zes maanden na het beëindigen van de noodlozing geen geldige analyseresultaten of debietgegevens beschikbaar zijn overeenkomstig de bepalingen in artikel 16, vervalt de aanrekening van de vergoeding door de nv Aquafin en worden de kosten voor de sanering van het geloosde bedrijfsafvalwater tijdens de noodlozing door de VMM aangerekend overeenkomstig artikel 4.2.2.1.10, § 1, van het decreet van 18 juli 2003.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-dae89634d07782b72dbcbe5e (context by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- de Vlaamse Codex Ruimtelijke Ordening, artikel 4.2.5, vervangen bij decreet het decreet van 17 mei 2024.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 17 juni 2025.
- De Strategische Adviesraad Ruimtelijke Ordening - Onroerend Erfgoed heeft advies gegeven op 27 augustus 2025.
- De Raad van State heeft advies nr. 78.589/1 gegeven op 24 december 2025, met toepassing van artikel 84, §1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-2709d79c47a10052b0f795b0 (cited by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Voor de volgende stedenbouwkundige handelingen kan de gemeenteraad met een stedenbouwkundige verordening een vergunningsplicht invoeren:
1° hoogstammige bomen vellen die geen deel uitmaken van een bos, die liggen binnen een straal van maximaal vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;
2° bomen vellen die op een hoogte van één meter boven het maaiveld een stamomtrek tussen 50 centimeter en één meter hebben, en die liggen buiten een straal van vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen en die geen deel uitmaken van een bos. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;
3° bomen vellen die op een hoogte van één meter boven het maaiveld een stamomtrek tussen 50 centimeter en één meter hebben, en die liggen binnen een straal van maximaal vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen en die geen deel uitmaken van een bos. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;
4° houtige beplantingen met erfgoedwaarde, opgenomen in de inventaris van landschappelijk erfgoed, vermeld in artikel 4.1.1, eerste lid, 4°, van het Onroerenderfgoeddecreet van 12 juli 2013, vellen of rooien;
5° de volgende handelingen aan het dak en de buitenmuren uitgevoerd aan beschermde monumenten en aan goederen in beschermde stads- en dorpsgezichten:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het wijzigen van de kleur van de afwerkingslagen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van de textuur of samenstelling van de afwerkingslagen, inclusief het verwijderen van voegen en het hervoegen;
d) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
e) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
f) het aanbrengen van publiciteitsinrichtingen;
g) het aanbrengen van zonnepanelen of zonneboilers, of van bovengrondse onderdelen van warmtepompen en airco’s.
6° de handelingen, vermeld in punt 5°, uitgevoerd aan niet beschermd onroerend erfgoed. De gemeentelijke stedenbouwkundige verordening bakent het deel van het grondgebied af dat omwille van zijn architectonische, stedenbouwkundige, esthetische, culturele, historische of wetenschappelijke waarde, aan de vergunningsplicht onderworpen wordt. De afbakening kan per gebied, per straatwand, per kadastraal perceel of op een andere wijze gebeuren.
In het eerste lid wordt verstaan onder:
1° hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft;
2° Stedenbouwkundig Vrijstellingenbesluit: het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is.
De gemeentelijke stedenbouwkundige verordening, vermeld in het eerste lid, geeft aan voor welke van de punten, vermeld in het eerste lid, 1° tot en met 6°, de gemeente in kwestie een vergunningsplicht invoert. De gemeentelijke stedenbouwkundige verordening kan daarbij niet afwijken van de tekst van die punten.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-b0f720f91e841c2228578aac (cited by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-cae93e02fa5c8d4094259f49 (context by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-3cd7602293e0f4d83969ce5c (cited by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
VERSLAG AAN DE VLAAMSE REGERING
1. Kadering
Op 17 mei 2024 bekrachtigde de Vlaamse Regering het Verzameldecreet Omgeving 2024.[1]
Dit decreet wijzigde de mogelijkheden voor overheden om via verordeningen een lokaal ruimtelijk beleid te voeren.
De memorie van toelichting bij dit Verzameldecreet Omgeving 2024[2] geeft aan dat de situatie, waarbij een lokaal bestuur via een stedenbouwkundige verordening quasi ongeremd bijkomende meldings- of vergunningsplichten kon invoeren, tot een enorme complexiteit van potentieel 300 verschillende regeltjes voor vrijstellingen en meldingsplichtige handelingen leidde.
Hierdoor zien burgers en bedrijven door de bomen het bos niet meer.
Zo bestaat er op vandaag in heel wat gemeenten een specifieke vergunningsplicht met betrekking tot het vellen van bomen en houtige beplantingen. Ook rond erfgoed hebben heel wat steden en gemeenten een strengere regeling en extra vergunningsplichten.
Dit leidt ook vaak tot willekeur, onbegrip en zelfs inbreuken, omdat de van toepassing zijnde regels niet of onvoldoende duidelijk zijn.
Daar waar in gemeente X een melding volstaat, zal in gemeente Y hiervoor een vergunningsaanvraag ingediend moeten worden, vaak met bijkomende stukken.
Het Verzameldecreet Omgeving 2024 voorziet dan ook in een systeem dat de principes van duidelijkheid en uniformiteit combineert met lokale autonomie en maatwerk, waarbij inspiratie werd gezocht bij de regeling inzake Onroerend Erfgoed en de gemeentelijke toelatingsplichten.
Het basisprincipe hierbij is dat alleen de Vlaamse Regering bepaalt welke handelingen vergunnings-plichtig, meldingsplichtig of vrijgesteld zijn. Gemeenten kunnen slechts in beperkte mate een vergunningsplicht invoeren voor die vrijgestelde of niet-vergunningsplichtige stedenbouwkundige handelingen die opgelijst worden door de Vlaamse Regering.
Gemeenten die dit wensen, kunnen uit de opgelijste handelingen die handelingen kiezen waarvoor zij voor (delen van) hun grondgebied een vergunningsplicht willen invoeren.
Gemeenten kunnen alleen kiezen uit de handelingen opgenomen in deze limitatieve lijst.
Gemeenten die een bijkomende vergunningsplicht wensen in te voeren, kunnen die alleen doen via een stedenbouwkundige verordening.
Hierbij wordt gewezen op een andere wijziging die het Verzameldecreet Omgeving 2024 aanbracht, met name de vooropgestelde heroriëntatie van het systeem van vrijstellingen en meldingen bij de stedenbouwkundige vergunningsplicht.
Zo worden meldingen geheroriënteerd naar die tijdelijke handelingen waarvoor een melding gewenst is.[3] Tegelijkertijd wordt ook het toepassingsgebied van de vrijstellingen herbekeken, deze zullen betrekking hebben op occasionele handelingen en de zeer frequent voorkomende handelingen met een beperkte impact.[4]
Voorliggend besluit inzake de limitatieve lijst gemeentelijke vergunningsplichten moet samen gelezen worden met de wijzigingen aan het Stedenbouwkundig Vrijstellingenbesluit en het Meldingsbesluit.
2. Handelingen waarvoor de gemeente een vergunningsplicht kan invoeren
Bomen vellen
Door het geldende Stedenbouwkundige Vrijstellingenbesluit is er een vergunningsplicht voor het vellen van hoogstammige bomen, verder dan vijftien meter gelegen van de betrokken woning van de persoon die de boom wil vellen.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-cd5b218cbf13847b77e80e65 (context by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Dit geldt tenzij er beroep kan gedaan worden op een andere vrijstelling, opgenomen in artikel 6.1, 2° tot en met 7°, van het Stedenbouwkundige Vrijstellingenbesluit.
Ligt de hoogstammige boom op minder dan vijftien meter van de woning, dan geldt in principe een vrijstelling.
Meerdere gemeenten vinden dit te soepel en willen een uitgebreidere vergunningsplicht. Vaak hebben ze via verordeningen reeds een vergunningsplicht ingevoerd rond het vellen van bomen. Deze verordeningen zijn zeer verscheiden van aard, zodat het aangewezen is om met de limitatieve lijst meer uniformiteit te verkrijgen. Er worden dan ook drie mogelijkheden om te verstrengen voorzien.
1° Gemeenten kunnen het vellen van hoogstammige bomen, dichter bij de woning, vergunningsplichtig maken.
2° Gemeenten kunnen het vellen van dunnere bomen (50 cm tot 1 meter omtrek), op minstens vijftien meter afstand van woningen, vergunningsplichtig maken. Dit geldt ook als er op het perceel geen woning aanwezig is.
3° Het vellen van dunnere bomen kan ook vergunningsplichtig worden gemaakt op minder dan vijftien meter van de woning.
Dit wordt geïllustreerd in de tekening hieronder, waarbij een dik punt een hoogstammige boom voorstelt en een dun punt een boom met diameter tussen 50 cm en 1 meter.
Ook combinaties van deze punten zijn mogelijk. Logische mogelijkheden en combinaties lijken:
Extra vergunningsplicht voor alle bomen (punten 1°, 2° en 3°)
Extra vergunningsplicht voor alle bomen 1° en 2°, en dus niet voor de dunnere bomen vlakbij woningen
Extra vergunningsplicht voor alleen bomen 1°
Extra vergunningsplicht voor alleen bomen 2°
Volgende mogelijkheden lijken minder logisch maar zijn niet strikt verboden:
Extra vergunningsplicht voor alleen bomen 3°
Extra vergunningsplicht voor alleen bomen 1° en 3°
Extra vergunningsplicht voor alleen bomen 2° en 3°
Het lijkt immers logisch om strenger te zijn naar het vellen van bomen die verder verwijderd zijn van woningen dan voor deze vlak bij woningen.
Houtige beplantingen met erfgoedwaarde vellen of rooien (punt 4°)
Ook wat houtige beplantingen met erfgoedwaarde betreft voelen sommige gemeenten de nood om bijkomende vergunningsplichten in te voeren.
De erfgoedwaarde van deze beplantingen is dan bepalend voor de vergunningsplicht, en niet de stamomtrek of de afstand tot een vergunde woning (zoals in punten 1°, 2° en 3° van voorliggend besluit). Alle lokale besturen zijn sinds 2017 bevoegd voor het inventariseren van houtige beplantingen met erfgoedwaarde/landschappelijk erfgoed. Gemeenten die erkend zijn als onroerend erfgoedgemeente zijn er sinds 2023 zelfs toe verplicht en beschikken over de mogelijkheid om deze inventaris vast te stellen. De vaststelling van deze inventaris brengt volgens het Onroerenderfgoeddecreet een zorg- en motiveringsplicht met zich mee, maar heeft geen impact op het al dan niet vergunningsplichtig zijn van het vellen of rooien van onroerende goederen die zijn opgenomen in de vastgestelde inventaris van landschappelijk erfgoed. Desalniettemin zetten veel gemeenten in op het inventariseren van houtig erfgoed. De mogelijkheid tot het invoeren van een eventuele vergunningsplicht stelt steden en gemeenten in staat in te zetten op het behoud van of de zorg voor bepaalde waardevolle bomen en struiken. Voorwaarde is wel dat deze beplantingen zijn opgenomen in de inventaris van landschappelijk erfgoed, die onderdeel vormt van de Inventaris Onroerend Erfgoed, de centrale referentiedatabank van onroerend erfgoed in Vlaanderen. Alle goederen waaraan het thema “houtige beplantingen met erfgoedwaarde," is of wordt toegekend, vallen onder het toepassingsgebied van deze bepaling (punt 4° in het BVR). Dit betekent niet dat deze houtkanten en bomen niet meer kunnen verdwijnen. Het vellen of rooien kan immers vergund worden als dit verantwoord is.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-0be7c6f7e09f0ec59d86176c (context by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Handelingen aan beschermd onroerend erfgoed of erfgoed met architectonische, stedenbouwkundige, esthetische, culturele, historische of wetenschappelijke waarde
Ook wat erfgoed betreft voelen sommige gemeenten de nood om bijkomende vergunningsplichten in te voeren. De regeling inzake onroerend erfgoed biedt reeds mogelijkheden maar die worden amper gebruikt omwille van de zwaarheid van de procedure.
Daarom worden hier twee mogelijkheden ingevoerd.
De mogelijkheid van punt 5° betreft wijzigingen aan beschermd onroerend erfgoed. Een gemeente die hiervoor kiest maakt deze handelingen, die normalerwijze enkel een erfgoed-machtiging behoeven, omgevingsvergunningsplichtig.
Deze handelingen stemmen overeen met de handelingen vermeld in hoofdstuk 4, afdeling 2, onderafdeling 2 van het Onroerenderfgoedbesluit.
Dit zijn de handelingen aan één of meerdere onroerende goederen in een vast te stellen inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013 waarvoor erkende onroerenderfgoedgemeenten een toelatingsplicht kunnen opleggen.
Aan de opsomming is enkel een bijkomend punt inzake zonnepanelen en zonneboilers toegevoegd. Stekkerzonnepanelen en zonneboilers kunnen het straatbeeld sterk beïnvloeden, maar deze installaties worden soms niet nagelvast aan de gevel of het balkon bevestigd, maar er los aan bevestigd en vallen dus in dat geval niet onder de andere punten.
De mogelijkheid van punt 6° voert een vergelijkbare vergunningsplicht in voor niet beschermd onroerend erfgoed. Dit wordt door de gemeente aangeduid in de verordening en kan dus ook over andere gebouwen dan geïnventariseerd onroerend erfgoed gaan. Dit is zeker aangewezen gelet op de ouderdom van de inventarissen in bepaalde streken. Recenter, visueel interessant erfgoed is vaak nog niet in de inventaris opgenomen.
Let wel, hierbij wordt verduidelijkt dat de afbakening door de gemeente slechts voor een deel van het grondgebied mag gebeuren. Wordt de vergunningsplicht ingevoerd voor deze handelingen uitgevoerd aan niet beschermd onroerend erfgoed, dient de gemeentelijke stedenbouwkundige verordening duidelijk het deel van het grondgebied af te bakenen waarop de vergunningsplicht geldt, alsook de redenen hiervoor. Als de gemeente er voor zou kunnen opteren om deze vergunningsplicht voor wijzigen van gevels op haar hele grondgebied in te voeren, doorkruist zij de administratieve vereenvoudiging die de Vlaamse Regering heeft gewenst voor het isoleren van gevels en daken van woningen en gebouwen. Dit is totaal ongewenst en wordt daarom onmogelijk gemaakt.
Punten 5° en 6° maken kleine en grote gevelwijzigingen vergunningsplichtig. Het is logisch dat ook een sloop van een gebouw zorgt voor een gevelwijziging. En dus gevat wordt door deze gemeentelijke vergunningsplicht, zo de gemeente die invoert.
Geen andere handelingen dan de vermelde handelingen
Uitgangspunt van de gewijzigde regeling is duidelijkheid en uniformiteit.
Gemeenten kunnen voor de opgelijste handelingen een vergunningsplicht voorzien, maar ook alleen voor deze handelingen.
Zij kunnen bijvoorbeeld niet bij verordening vastleggen dat er een vergunningsplicht geldt voor het vellen van dunnere bomen (50 cm tot 1 meter omtrek) vanaf 12 m of 7 m van de woning. Het is of geen vergunningsplicht, of een vergunningsplicht vanaf 15 m. (punt 2°) of voor het vellen van alle dunnere bomen (punt 2° en 3°)
Idem voor de handelingen aan onroerend erfgoed. Het is een vergunningsplicht voor a) tot en met e) of geen vergunningsplicht.
3. Bespreking van de overgangsmaatregelen
Gezien enkel gemeentelijke verordeningen vergunningsplichten kunnen bevatten voor handelingen die opgenomen zijn op de limitatieve lijst, zullen verordeningen die daarmee strijdig zijn moeten worden opgeheven.
Opdracht voor gemeenten en provincies
Artikel 4.2.6, eerste lid, VCRO bevat hiertoe een opdracht naar de lokale besturen: zij passen bestaande bouwverordeningen of stedenbouwkundige verordeningen waarin bijkomende vergunningsplichten of meldingsplichten zijn opgenomen, aan binnen twee jaar nadat de Vlaamse Regering de limitatieve lijst heeft vastgesteld, voor zover deze verordeningen andere vergunningsplichten of meldingsplichten bevatten die niet opgenomen worden op de limitatieve lijst.
Ook hiervoor dient de procedure tot opheffing van verordeningen gevolgd te worden (expliciet geregeld door het Verzameldecreet Omgeving 2024).
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-580a8c3d2930a3bed5e8e397 (cited by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Hierbij wordt gewezen op de gewijzigde regelgeving voor het opheffen van oude verordeningen.
Voor de loutere opheffing van bouwverordeningen of stedenbouwkundige verordeningen die zijn vastgesteld voor 1 september 2009[5], kan de Vlaamse Regering, de provincieraad of de gemeenteraad onmiddellijk tot opheffing overgaan.
Opheffing van rechtswege
Daarnaast wordt een hakbijl voorzien in artikel 4.2.6, tweede en derde lid, VCRO: zijn de verordeningen niet tijdig aangepast, zullen de bepalingen die een vergunningsplicht of meldingsplicht bevatten, van rechtswege opgeheven zijn na deze 2 jaar.
Hierbij is wel voorzien dat bij een opheffing van rechtswege een aanvraag voor een omgevingsvergunning die is ingediend voor de datum van de van rechtswege opheffing, behandeld wordt op grond van de bepalingen die geldig waren op het tijdstip waarop de aanvraag is ingediend.
Met andere woorden, aangezien voorliggend besluit in werking treedt op 1 maart 2026, dienen gemeentelijke of provinciale stedenbouwkundige verordeningen die een vergunningsplicht (of meldingsplicht) bevatten voor handelingen die niet voorkomen op de limitatieve lijst, aangepast te worden tegen 1 maart 2028.
Zijn deze niet aangepast, worden deze op dat ogenblik van rechtswege opgeheven.
Aanvragen die worden ingediend op 1 december 2027 zullen behandeld worden, rekening houdend met betrokken oude verordening. Betrokken oude, niet aangepaste verordening zal niet langer spelen voor aanvragen ingediend vanaf 1 maart 2028.
[1] Decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening, B.S. 10 juli 2024.
[2] Parl.St. Vl.Parl. 2023-24, nr. 2182/1.
[3] Wijziging van artikel 4.2.2 VCRO.
[4] Wijziging van artikel 4.2.3 VCRO.
[5] Datum waarop de regeling van het decreet van 27 maart 2009 tot aanpassing van het ruimtelijke plannings-, vergunnings- en handhavingsbeleid in werking is getreden
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-2d85b8c9249b1b3e5b177af4 (context by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Raad van State
afdeling Wetgeving
advies 78.589/1
van 24 december 2025
over
een ontwerp van besluit van de Vlaamse Regering ‘tot vaststelling van de limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau, vermeld in artikel 4.2.5 van de Vlaamse Codex Ruimtelijke Ordening’
Op 2 december 2025 is de Raad van State, afdeling Wetgeving, door de Vlaamse minister van Omgeving en Landbouw verzocht binnen een termijn van dertig dagen een advies te verstrekken over een ontwerp van besluit van de Vlaamse Regering ‘tot vaststelling van de limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau, vermeld in artikel 4.2.5 van de Vlaamse Codex Ruimtelijke Ordening’.
Het ontwerp is door de eerste kamer onderzocht op 16 december 2025. De kamer was samengesteld uit Wilfried Van Vaerenbergh, eerste voorzitter van de Raad van State, Pierre Lefranc, kamervoorzitter, Tim Corthaut, staatsraad, Michel Tison, assessor, en Eline Yoshimi, griffier.
Het verslag is uitgebracht door Githa Scheppers, eerste auditeur.
Het advies, waarvan de tekst hierna volgt, is gegeven op 24 december 2025.
*
1. Met toepassing van artikel 84, § 3, eerste lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973, heeft de afdeling Wetgeving zich toegespitst op het onderzoek van de bevoegdheid van de steller van de handeling, van de rechtsgrond, alsmede van de vraag of aan de te vervullen vormvereisten is voldaan.
*
Strekking van het ontwerp
2. Artikel 4.2.5, eerste lid, van de Vlaamse Codex Ruimtelijke Ordening machtigt de Vlaamse Regering een limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau vast te stellen. Enkel voor de vrijgestelde of niet-vergunningsplichtige stedenbouwkundige handelingen die voorkomen op die lijst, kan een gemeentelijke stedenbouwkundige verordening voor het gehele grondgebied van de gemeente of voor een deel ervan, een vergunningsplicht invoeren.
Het ontwerp voert deze machtiging uit en stelt de limitatieve lijst vast van stedenbouwkundige handelingen waarvoor de gemeenteraad met een stedenbouwkundige verordening een vergunningsplicht kan invoeren.[1]
Onderzoek van de tekst
Inwerkingtreding
3. Gelet op de samenhang met de voormelde adviesaanvragen 78.591/1 en 78.593/1 dient de inwerkingtreding van de te nemen besluiten op elkaar te worden afgestemd om ongewilde rechtsgevolgen te voorkomen.
[1] Uit het verslag aan de Vlaamse Regering blijkt dat voorliggend ontwerp moet worden samen gelezen met het ontwerp van besluit van de Vlaamse Regering ‘tot wijziging van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is en van het besluit van de Vlaamse Regering van 7 mei 2021 tot uitvoering van diverse bepalingen uit de wet van 28 december 1967 betreffende de onbevaarbare waterlopen en tot wijziging van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft het toezicht op de naleving van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen’, ingeschreven op de rol met het nummer 78.593/1, en het ontwerp van besluit van de Vlaamse Regering ‘tot wijziging van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening’, ingeschreven op de rol met het nummer 78.591/1.
```

### vcro-codex p-0b1ebeed58d3a71c17d879b1 (context by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
De Vlaamse Regering bepaalt de lijst van de handelingen waarvoor in afwijking van artikel 4.2.1 geen omgevingsvergunning voor stedenbouwkundige handelingen vereist is. Ze houdt hierbij rekening met:
1° het occasioneel karakter van de handelingen, of;
2° de ruimtelijke impact van de handelingen omwille van hun omvang, aard of ligging.
Handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt, worden uitgesloten van de lijst van handelingen waarvoor in afwijking van artikel 4.2.1 geen omgevingsvergunning voor stedenbouwkundige handelingen vereist is.
```

### vcro-codex p-598982f71e4140d4a06dc4f5 (cited by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
Een gemeentelijke stedenbouwkundige verordening kan voor het gehele grondgebied van de gemeente of voor een deel ervan, alleen een vergunningsplicht invoeren voor vrijgestelde of niet-vergunningsplichtige stedenbouwkundige handelingen die voorkomen op een door de Vlaamse Regering vast te stellen limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau.
Een verordening kan de vergunningsplicht niet vervangen door een meldingsplicht of vrijstelling. Een verordening kan een meldingsplicht niet vervangen door een vergunningsplicht of vrijstelling.
```

### vcro-codex p-2926c75157a1cb2268911a51 (cited by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
De gemeenteraden en provincieraden brengen eventueel bestaande bouwverordeningen of stedenbouwkundige verordeningen waarin bijkomende vergunningsplichten of meldingsplichten zijn opgenomen die niet zijn voorzien in artikel 4.2.5, in overeenstemming met de bepalingen van deze codex binnen een termijn van twee jaar na datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld.
Bepalingen in bestaande gemeentelijke of provinciale stedenbouwkundige verordeningen die bijkomende vergunningsplichten ingevoerd hebben, die niet zijn voorzien in artikel 4.2.5, worden van rechtswege opgeheven twee jaar na de datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld.
Bepalingen in bestaande gemeentelijke of provinciale stedenbouwkundige verordeningen die bijkomende meldingsplichten regelen, worden van rechtswege opgeheven twee jaar na de datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld.
```

### vcro-codex p-1a504b44b424bd2d70709501 (context by lk-2172a676-6e1f-4525-a76d-5d17552973bf)

```text
De uitvoering van vergunde stedenbouwkundige handelingen betreffende een constructie mag worden gecombineerd met de uitvoering van de volgende stedenbouwkundige handelingen:
1° handelingen die niet zijn onderworpen aan de vergunningsplicht, opgenomen in artikel 4.2.1;
2° handelingen die zijn vrijgesteld van de vergunningsplicht in toepassing van artikel 4.2.3;
3° handelingen die zijn onderworpen aan de meldingsplicht in toepassing van artikel 4.2.2, voor zover deze handelingen beperkt blijven tot handelingen binnen in gebouwen.
Het eerste lid is slechts van toepassing voor zover de handelingen, opgesomd in het eerste lid, niet uitdrukkelijk verboden of beperkt zijn in de vergunning.
In afwijking van het eerste lid kunnen handelingen die het voorwerp uitmaken van gemeentelijke stedenbouwkundige verordeningen, opgemaakt met toepassing van artikel 4.2.5 of 4.2.6, niet gecombineerd worden met de uitvoering van vergunde stedenbouwkundige handelingen betreffende een constructie.
De handelingen, vermeld in het eerste lid, worden niet beschouwd als strijdig met de verleende stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-612e2828dbce547499bd7f1e (context by lk-01a7e45b-c99e-4162-81d2-64ad333e7bbc)

```text
Art. 57. § 1. Als de derde de bepalingen van dit hoofdstuk niet naleeft en voor zover de distributiebeheerder hier kennis van heeft, deelt de distributienetbeheerder onmiddellijk de corrigerende maatregelen mee die de betrokken derde kan nemen. Als dat nodig is, vraagt de distributienetbeheerder een onderling overleg tussen de partijen om corrigerende maatregelen te bepalen.
Tijdens dat overleg kan de distributienetbeheerder aanbevelen de werken stil te leggen. In dat geval is het aangewezen dat de werken alleen opgestart worden in overleg met de distributienetbeheerder.
De corrigerende maatregelen zijn volledig ten laste van de derde.
§ 2. Als er geen overleg is of geen akkoord wordt bereikt, kan de distributienetbeheerder vragen aan de toezichthouders om de werken onmiddellijk te laten stopzetten.
De toezichthouders beslissen over de heropstart van de werken, na overleg met de distributienetbeheerder.
HOOFDSTUK 9. - Exploitatievoorwaarden en de controles van de distributie-installaties
Afdeling 1. - Toegang tot de distributie-installaties
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-ceff2984efa898b2ebb03c35 (cited by lk-01a7e45b-c99e-4162-81d2-64ad333e7bbc)

```text
Art. 58. Het is verboden om zonder toelating van de distributienetbeheerder:
1° zich te begeven op de terreinen of in de gebouwen die de distributienetbeheerder exploiteert;
2° zich te begeven in of op delen van de distributie-installaties die geëxploiteerd worden, opgericht zijn, geïnstalleerd of gebouwd worden;
3° het personeel van de distributienetbeheerder of iedereen die daarvoor de toelating heeft, op welke manier dan ook de toegang tot alle distributie-installaties te verhinderen of te belemmeren.
Afdeling 2. - Organisatie
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-6e99602299f89c2d29fb47ff (context by lk-01a7e45b-c99e-4162-81d2-64ad333e7bbc)

```text
Art. 59. De distributienetbeheerder beheert en onderhoudt de distributie-installaties. De distributienetbeheerder zorgt minstens voor de volgende elementen:
1° een passende opleiding voor het personeel dat betrokken is bij het beheer en het onderhoud van de distributie-installaties;
2° gekwalificeerd personeel dat permanent beschikbaar is;
3° het noodzakelijke materieel, de uitrustingen en communicatiemiddelen om de distributie-installaties te beheren en te onderhouden;
4° een communicatiesysteem dat iedereen toelaat een gasgeur of een incident te melden.
De distributienetbeheerder kan, als de omstandigheden dat eisen, zo snel mogelijk een afgevaardigde ter plaatse sturen.
Afdeling 3. - Beheer- en onderhoudsprocedure
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-42ee725443127d536fc8cda7 (context by lk-01a7e45b-c99e-4162-81d2-64ad333e7bbc, lk-166307a6-3658-4342-9c67-940e55056988)

```text
Art. 3. Dit besluit is van toepassing op de volgende installaties:
1° nieuwe distributie-installaties;
2° uitbreidingen en volledige verplaatsingen over een lengte van meer dan 100 meter van bestaande distributie-installaties vanaf deze zijn ontworpen na de inwerkingtreding van dit besluit.
De herstellingen, de aanpassingen die geen uitbreidingen of geen volledige verplaatsingen over een lengte van meer dan 100 meter zijn en de vervangingen die vergelijkbaar zijn met herstellingen van de bestaande distributie-installaties mogen worden uitgevoerd hetzij in overeenstemming met dit besluit, hetzij in overeenstemming met de reglementaire voorschriften die van kracht waren op het ogenblik van de aanleg van die installaties. Bij het maken van deze afweging zal de distributienetbeheerder in de mate van het mogelijke de bepalingen van dit besluit toepassen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-d5d4db045e2f51231c3d332d (cited by lk-01a7e45b-c99e-4162-81d2-64ad333e7bbc, lk-166307a6-3658-4342-9c67-940e55056988)

```text
Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75, 1° tot en met 3°. Artikel 64 en 65 zijn van toepassing op bestaande distributie-installaties in de mate waarin de distributienetbeheerder beschikt over de plannen en technische documenten. Artikel 66 is van toepassing op bestaande distributie-installaties in de mate waarin de distributienetbeheerder beschikt over de vermelde gegevens.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b27e7678ad765cd40414439f (context by lk-01a7e45b-c99e-4162-81d2-64ad333e7bbc, lk-166307a6-3658-4342-9c67-940e55056988)

```text
Art. 4. Dit besluit is van toepassing op de volgende personen:
1° de distributienetbeheerder;
2° elke natuurlijke of rechtspersoon die werken in de nabijheid van distributie-installaties wil aanvatten;
3° elke natuurlijke of rechtspersoon die belast is met toezicht op werken in de nabijheid van distributie-installaties.
HOOFDSTUK 2. - Technische kenmerken van het aardgasdistributienet
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-aac9b92b494f580bde582114 (context by lk-01a7e45b-c99e-4162-81d2-64ad333e7bbc, lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec, lk-166307a6-3658-4342-9c67-940e55056988)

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
Dossiernummer : 2026052909
Naar boven
Naar boven
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-c518a591c8b56810a9595ca2 (cited by lk-01a7e45b-c99e-4162-81d2-64ad333e7bbc, lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec, lk-166307a6-3658-4342-9c67-940e55056988)

```text
Titel
2026005281
29 MEI 2026. - Besluit van de Vlaamse Regering tot regeling van de veiligheidsmaatregelen bij de oprichting en exploitatie van aardgasdistributie-installaties en bij werken in de nabijheid van die installaties
Bron: Vlaamse Overheid
Publicatie: 16 juli 2026
Nummer: 2026005281
bladzijde: 38375
Dossiernummer: 2026-05-29/09
Inwerkingtreding : 26 juli 2026
Deze tekst wijzigt de volgende tekst:
1971062803
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-a20f3de007063811cddb9c42 (context by lk-01a7e45b-c99e-4162-81d2-64ad333e7bbc, lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec, lk-166307a6-3658-4342-9c67-940e55056988)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities en toepassingsgebied
Afdeling 1. - Definities
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b8749ff0e5f6ca8552a7fcab (context by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
Artikel 1. Dit besluit wordt aangehaald als: de Veiligheidscode Aardgasdistributie van 2026.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-63b97ce200a8237d7528ffbd (cited by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
Art. 2. In dit besluit wordt verstaan onder:
1° aansluiting: de dienstleiding en de meter;
2° aansluitingspunt: de fysieke plaats van het punt waar de aansluiting is verbonden met de aardgasdistributieleiding of de verdeelleiding van het gesloten distributienet voor aardgas;
3° bedrijfsdruk: de druk van het aardgasdistributienet onder normale bedrijfsvoorwaarden, die altijd lager dan of gelijk aan de maximale bedrijfsdruk is;
4° bestaande distributie-installatie: het geheel of een deel van een distributie-installatie dat in gebruik genomen of ontworpen is vóór de inwerkingtreding van deze veiligheidscode;
5° bijzondere technische bepalingen: de bijzondere technische bepalingen, vermeld in artikel 75 van dit besluit;
6° binneninstallatie: de leiding met toebehoren na de meter;
7° componenten: constructie-elementen van een distributie-installatie;
8° derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1, 2° tot en met 4°, van het koninklijk besluit van 21 september 1988 betreffende de voorschriften en de verplichtingen van raadpleging en informatie bij het uitvoeren van werken in de nabijheid van installaties van vervoer van gasachtige en andere produkten door middel van leidingen, een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;
9° dienstleiding: de leiding die de verbinding vormt tussen de distributieleiding, vanaf het aansluitingspunt, en de meter;
10° distributie-installatie: de leidingen, de stations, de opslagmiddelen, de gebouwen, de machines, en in het algemeen, alle toestellen en elementen die nodig zijn voor de aardgasdistributie;
11° distributieleiding: de leiding gelegen tussen de stations en de dienstleiding;
12° distributienetbeheerder: de aardgasdistributienetbeheerder, vermeld in artikel 1.1.3, 7°, van het Energiedecreet van 8 mei 2009;
13° distributienetgebruiker: de netgebruiker, vermeld in artikel 1.1.3, 91° /1, van het Energiedecreet van 8 mei 2009, die aardgas injecteert op of afneemt van een distributienet;
14° druk: de druk die gemeten wordt boven de atmosferische druk, ook overdruk genoemd;
15° groot incident: een incident met een of meer van volgende gevolgen:
a) een brand of explosie;
b) een overlijden of ernstige verwondingen;
c) materiële schade die de integriteit van de distributie-installatie in gevaar kan brengen;
d) ernstige materiële schade bij derden;
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b18340795e56ad625a163684 (context by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
e) een langdurige onderbreking van de aardgastoevoer naar een groot aantal distributienetgebruikers;
f) beschadiging van een middendrukleiding, categorie C, met lekkage tot gevolg;
g) verontrusting van de publieke opinie;
h) elke andere gebeurtenis waarover de distributienetbeheerder het nuttig acht om de toezichthouders te informeren;
16° incident: een ongewenste gebeurtenis met betrekking tot een distributie-installatie;
17° KLIP: het Kabel en Leiding Informatie Portaal, vermeld in artikel 2, § 1, 1°, van het KLIP-decreet van 14 maart 2008;
18° kunstwerk: een door de mens vervaardigd bouwwerk waarvan bewoning niet de hoofdfunctie is;
19° lagedrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk geen honderd mbar overschrijdt;
20° leiding: het deel van een distributie-installatie dat bestemd is voor de distributie van aardgas, met inbegrip van zowel de distributieleiding als de dienstleiding;
21° maximale bedrijfsdruk: de maximumdruk waarbij een systeem onder normale bedrijfsvoorwaarden continu uitgebaat kan worden;
22° middendrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk meer dan honderd mbar bedraagt zonder zestien bar te overschrijden;
23° middendrukleiding, categorie C: leiding waarvan de maximale bedrijfsdruk meer dan vijf bar bedraagt zonder zestien bar te overschrijden;
24° nieuwe distributie-installatie: het geheel of een deel van een distributie-installatie ontworpen vanaf de inwerkingtreding van dit besluit;
25° normale bedrijfsvoorwaarden: de afwezigheid van storing in enig apparaat of in enig regelsysteem;
26° noodplan: het noodplan, vermeld in artikel 70;
27° station: een installatie waarvan de belangrijkste functie het regelen van het debiet of de druk, het meten, het verwerken of het beheren van de stromen is;
28° toezichthouders: de personen, vermeld in artikel 16.1.3, § 3, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
29° werken: werken die onder, op of boven domeingoederen of private goederen worden uitgevoerd en distributie-installaties kunnen schaden.
Afdeling 2. - Toepassingsgebied
```

### pipelines-works-royal-decree-1988 p-0d7bd2b5b1c5ac751ee5298f (context by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
Tekst
HOOFDSTUK I. - Begripsbepalingen.
```

### pipelines-works-royal-decree-1988 p-e306bcb22b1291ec6570a257 (cited by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
Artikel 1.[1 Voor de toepassing van dit besluit wordt verstaan onder:
1° de werken: alle werken die onder, op of boven openbaar domein of particuliere eigendommen worden uitgevoerd en vervoerinstallaties kunnen schaden, onder meer het bouwen, het afbreken, het aanleggen van draineerbuizen, het diepploegen en diepwoelen, uitgraven of uitvoeren van grondwerk op een diepte van meer dan vijftig centimeter, het aanaarden, het boren, het persen, het inheien van palen of schuttingsplanken, het opstapelen op de grond van zware voorwerpen, het wijzigen van het grondprofiel, het aanplanten of verwijderen van diepwortelende planten, mijn-, graverij- of groefwerken, het verkeer met zware werktuigen buiten de hiervoor aangelegde wegen, het gebruik van springstoffen, het ruimen van grachten;
2° de bouwheer: elke natuurlijke of rechtspersoon die beslist werken te verwezenlijken, ongeacht of die voor het ontwerp of de uitvoering van de werken een beroep doet op derden;
3° de ontwerper: elke natuurlijke persoon of rechtspersoon belast met de studie van de uit te voeren werken en het opstellen van een ontwerp;
4° de aannemer: elke natuurlijke persoon of rechtspersoon die werken uitvoert, hetzij voor eigen rekening, hetzij voor rekening van een bouwheer doch buiten een arbeidsovereenkomst;
5° de vervoerder: de houder van een vervoersvergunning;
6° de beschermde zone: de zone die de vervoerinstallaties inkadert op 15 meter aan weerszijden van hun inplanting, in voorkomend geval uitgebreid tot de zone waar de uitvoering van de werken de stabiliteit van de voormelde zone of de integriteit van de vervoerinstallaties kan schaden, uitgezonderd voor de toepassing van hoofdstuk III waar de beschermde zone 15 meter aan weerszijden van de vervoerinstallaties bedraagt, of kleinere breedte zoals overeengekomen tussen de vervoerder en de uitbater van ondergrondse bouwwerken van openbaar nut;
7° de uitbater van ondergrondse bouwwerken van openbaar nut: de uitbater van ondergrondse bouwwerken aangewend als openbare nutsvoorzieningen, die regelmatige en veelvuldige ingrepen vergen, te weten de netten van de distributiediensten van water, elektriciteit, gas, stoom, warmte en warmwater, de netten van stadsverwarming, de netten van teledistributie en telecommunicatie, de rioleringsnetten, en de netten voor vervoer van elektriciteit door middel van ondergrondse kabels;
8° het centraal meldpunt: de internettoepassing die als doel heeft iedereen die werken plant de mogelijkheid te geven zich te informeren over de aanwezigheid van vervoersinstallaties in de nabijheid van de bedoelde werken; deze toepassing mag enkel worden geëxploiteerd door rechtspersonen die hiervoor zijn aangesteld door de minister bevoegd voor Energie. Met "centraal meldpunt" wordt ook bedoeld een met het centraal meldpunt verbonden en door een bevoegde gewestelijke overheid erkende internettoepassing met gelijkaardige doelstelling;
9° de kleine geplande werken: de werken zoals die van aansluiting, onderhoud, controle, bescherming en opzoeking, waarvoor enkel uitgravingen van geringe omvang nodig zijn. Het diepwoelen, diepploegen en het ruimen van grachten zijn eveneens kleine geplande werken;
10° de herstellingswerken die spoed eisen: elke interventie als reactie op een incident dat de veiligheid van personen of goederen in het gedrang brengt, of voor het behoud van de openbare dienstverlening. Worden onder andere beschouwd als herstellingswerken die spoed eisen: het lek op een water- of gasleiding, de onderbreking van een netwerk, een elektrisch incident, het dreigend risico van een incident op een kabel of leiding, de verzakking van de wegenis;
11° het manueel werken: het werken zonder hulpmiddelen die aangedreven zijn door een externe energiebron. Het werken met een zuigwagen met een zachte kop wordt gelijkgesteld met manueel werken;
12° de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen: de code zoals goedgekeurd door het ministerieel besluit van 7 juni 2017 tot goedkeuring van de Technische Code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen.]1
----------
(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>
HOOFDSTUK II. - Uitvoering van werken in een beschermde zone in het algemeen.
```

### pipelines-works-royal-decree-1988 p-d706e4d2bb6c0e5462a4b30c (context by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
Art. 2.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-2f3187a5fd66c3e8481d8a15 (context by lk-166307a6-3658-4342-9c67-940e55056988)

```text
Art. 16. Bij de aanleg van leidingen worden de volgende minimumafstanden geëerbiedigd tussen de leiding en andere ondergrondse installaties. Die minimumafstanden worden gemeten tussen de beschrijvende van de leidingen, met inbegrip van de bekleding:
1° 10 centimeter in geval van een kruising;
2° 20 centimeter in geval van een parallel tracé.
Als die minimumafstanden niet geëerbiedigd kunnen worden, worden bijzondere compenserende veiligheidsmaatregelen genomen overeenkomstig de bijzondere technische bepalingen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-2da08c885cdb9db3183cf1d6 (cited by lk-166307a6-3658-4342-9c67-940e55056988)

```text
Art. 17. Bij de aanleg van ondergrondse installaties in de buurt van bestaande leidingen worden de volgende minimumafstanden geëerbiedigd:
1° 10 centimeter in geval van een kruising;
2° 20 centimeter in geval van een parallel tracé, waar bijgevolg een afstand van 20 centimeter rondom de volledige buitenkant van de leiding wordt vrijgehouden.
In langsrichting boven de leiding wordt een zone, met een breedte van 10 centimeter langs rechts en langs links, en hoogte tot aan het afgewerkte grondniveau vrijgehouden.
In afwijking van het eerste lid, 1° en 2°, kunnen de betrokken partijen bij overeenkomst uitzonderingen bepalen via bijzondere compenserende veiligheidsmaatregelen overeenkomstig de bijzondere technische bepalingen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-7ae9de1cefa969227f084f52 (context by lk-166307a6-3658-4342-9c67-940e55056988)

```text
Art. 18. Behalve bij technische noodzaak worden de dienstleidingen loodrecht op de distributieleiding aangelegd.
HOOFDSTUK 5. - Bescherming van de installaties tegen corrosie
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-f5a7cb0647b7bd8840c09023 (context by lk-166307a6-3658-4342-9c67-940e55056988)

```text
Art. 53. Elke beschadiging van een distributie-installatie wordt onmiddellijk gemeld aan de distributienetbeheerder. In geval van een gaslek neemt de derde alle maatregelen om de risico's te beperken, waarbij die rekening houdt met de informatie die die ontvangt van de distributienetbeheerder overeenkomstig artikel 38, tweede lid.
Elke derde die een gebrek aan draagvermogen van de ondergrond vaststelt tijdens de uitvoering van de werken, brengt de distributienetbeheerder en de wegbeheerder daarvan op de hoogte. De derde neemt alle maatregelen om schade te voorkomen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-d6056007d2d050f1f6c6a30b (cited by lk-166307a6-3658-4342-9c67-940e55056988)

```text
Art. 54. De derde respecteert de minimumafstanden, vermeld in artikel 17, en vergroot die afstanden waar dat mogelijk is.
Afdeling 3. - Maatregelen vóór het voltooien van de werken
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-6d9203121c353d9184c926f8 (context by lk-166307a6-3658-4342-9c67-940e55056988)

```text
Art. 55. De sleuf wordt aangevuld met zand of fijne aarde, vrij van stenen of hard materiaal, met uitsluiting van zelfverdichtende, uitgraafbare materialen. De aanvulling gebeurt met een dikte van ten minste twintig centimeter. De sleuf wordt zorgvuldig verdicht met handwerktuigen.
Bij ondergraving van een distributie-installatie brengt de derde opnieuw een steunlaag aan om verzakkingen te voorkomen die de distributie-installatie kunnen beschadigen.
```


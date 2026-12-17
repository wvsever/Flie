# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-348062cd-d180-41f7-9217-5d5bbbb6ff63

- inputSha256: `30e82a0593283f1a84affdb1d39018bc1f1f5d8c9a6cd9dfcf4a91f6ba3b24bb`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-264ffe75aaa351d621def37b (context), privacy-act-2018/p-5c476ae8a8995b15d860c98e (cited), privacy-act-2018/p-d69a791731925672e87d4297 (context), privacy-act-2018/p-8b8065743395230c54491edd (context), privacy-act-2018/p-b5d98621ecd749c2b646b1b0 (cited), privacy-act-2018/p-08d774e8e8b3e5707d4eff58 (context), gdpr-2016-679/p-e3bb239faac144216c22c0ff (context), gdpr-2016-679/p-3d3fa949d040e296a095c05e (cited), gdpr-2016-679/p-6a8d2ca0498f7dd225075d26 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-348062cd-d180-41f7-9217-5d5bbbb6ff63","kind":"exception","title":"GDPR administrative fines (art. 83) do not apply to public authorities and their appointees, except public-law legal persons offering goods or services on a market (Privacy Act art. 221, § 2)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-5c476ae8a8995b15d860c98e","quote":"Het artikel 83 van de Verordening is niet van toepassing op de overheid en hun aangestelden of gemachtigden, tenzij het gaat om een publiekrechtelijke rechtspersoon die goederen of diensten aanbiedt op een markt."},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-5c476ae8a8995b15d860c98e","quote":"De corrigerende bevoegdheden van de toezichthoudende autoriteit krachtens artikel 58.2 van de Verordening zijn tevens van toepassing op de artikelen 7 tot 10"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-b5d98621ecd749c2b646b1b0","quote":"de Federale Staat, de deelstaten en lokale overheden;"},{"id":"e4","sourceId":"gdpr-2016-679","passageId":"p-3d3fa949d040e296a095c05e","quote":"kan elke lidstaat regels vaststellen betreffende de vraag of en in hoeverre administratieve geldboeten kunnen worden opgelegd aan in die lidstaat gevestigde overheidsinstanties en overheidsorganen."}],"actor":{"text":"Public authorities (as defined in art. 5) and their appointees or agents.","evidenceIds":["e1","e3"]},"action":{"text":"Are not subject to the administrative fines of art. 83 GDPR, unless they are public-law legal persons offering goods or services on a market.","evidenceIds":["e1"]},"conditions":[{"text":"The supervisory authority's corrective powers under art. 58.2 GDPR also apply to arts. 7 to 10 of this Act (among others).","evidenceIds":["e2"]},{"text":"The exemption rests on art. 83(7) GDPR, which lets each Member State decide whether and to what extent administrative fines may be imposed on public authorities and bodies established there, without prejudice to the corrective powers of art. 58(2).","evidenceIds":["e4"]}],"limitations":["Research package rq-4e1bd6971fdfd5ff6168c979a0d5a72a (p-5c476ae8a8995b15d860c98e). Art. 5 (p-b5d98621ecd749c2b646b1b0) lies outside the batch and is cited as context.","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026). Regulation (EU) 2016/679 (GDPR), to which the Act refers, was not read for this proposition. The extraction replaces some characters with placeholders.","For Flie: a private construction company is not an 'overheid' and remains subject to GDPR fines; a municipal works department using Flie might be, unless it offers services on a market. Not legal advice. Whether a particular Flie feature meets the GDPR and this Act is for the company as controller and its advisor to assess.","9 December 2026 follow-up: art. 83(7) GDPR (gdpr-2016-679) was read and is quoted as the basis of the exemption.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd

- inputSha256: `6dbd1f4ac4e7356d2bc78c9304e66ea0ffe41316a5757b94c2abbcf82bd3aa24`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-d28563fbd22cdab8c909bdcd (context), economic-law-code-2013/p-4cd6bfec28816eb40214cf42 (cited), economic-law-code-2013/p-eecbf18074f3cb448e70b4e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd","kind":"definition","title":"Mortgage credit agreements are concluded by handwritten or electronic signature: a qualified e-signature or seal, or another e-signature that ensures identity, consent and integrity, proven by the lender if disputed (Code of Economic Law art. VII.134 § 1)","actor":{"text":"Lenders and consumers concluding a mortgage credit agreement under Book VII, Title 4, Chapter 2.","evidenceIds":["e1"]},"action":{"text":"Conclude the agreement on a durable medium by handwritten signature or electronic signing of all contracting parties; electronic signing is either a qualified electronic signature or qualified electronic seal under Regulation (EU) No 910/2014, or another electronic signature that ensures the parties' identity, their consent to the content and the preservation of the agreement's integrity; each party with a distinct interest receives a copy.","evidenceIds":["e1","e2","e3","e5","e7"]},"conditions":[{"text":"The King may set criteria for the other electronic signature.","evidenceIds":["e6"]},{"text":"If disputed, the lender must prove that the non-qualified electronic signature actually performs those functions.","evidenceIds":["e4"]}],"limitations":["Research package rq-f3485cbd214c5a10d9553f85c990d02e (art. VII.134, p-4cd6bfec28816eb40214cf42). The article sits in the mortgage credit chapter; the consumer-credit counterpart (art. VII.78) was not read. Amendment footnotes for the signature wording were not traced; no royal decree with criteria was found.","This is a sector rule for credit agreements, not a general Belgian rule for contracts or work-order confirmations; it does not show what a construction customer's signature proves. Civil Code Book 8 and eIDAS govern that question (REG-50f8ba6a).","For Flie: it illustrates the functions Belgian law can require of a non-qualified e-signature (identity, consent to content, integrity) and that the relying party may bear the burden of proof; Flie's finger-drawn confirmation is not claimed to meet them.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026; it already shows amendments by the Act of 20 July 2026 with later commencement dates). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"De kredietovereenkomst wordt gesloten door de handmatige handtekening of de elektronische ondertekening, van alle contracterende partijen"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"of door een andere elektronische handtekening, die de identiteit van de partijen, hun instemming met de inhoud van de kredietovereenkomst en het behoud van de integriteit van deze overeenkomst verzekert."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"In geval van betwisting is het aan de kredietgever om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"Elke overeenkomstsluitende partij die een onderscheiden belang heeft, krijgt een exemplaar van de kredietovereenkomst."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"De Koning kan hiertoe criteria bepalen."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"en wordt opgesteld op een [3 duurzame gegevensdrager]3"}]}
```

## lk-51fb1c50-2f4e-43bd-a840-994e2016a668

- inputSha256: `2bbefd2c53f4e432d90a927e38ebb9f374faff17b95a77a762f78eb9313c2f4b`
- dependencyDigests: `{}`
- passages: dpa-dpia-list-2019/p-e44a31f99e795318033d2914 (context), dpa-dpia-list-2019/p-85e7f21af37880d130053f61 (cited), dpa-dpia-list-2019/p-9dec58f51e4ce26b19c9112d (context), dpa-dpia-list-2019/p-2bbc310631ed9488a643713d (context), dpa-dpia-list-2019/p-2bd2595cbfb4a8d325c24e23 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-51fb1c50-2f4e-43bd-a840-994e2016a668","kind":"obligation","title":"DPIA trigger: automated health data from active implantable medical device","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"dpa-dpia-list-2019","passageId":"p-85e7f21af37880d130053f61","quote":"De verwerkingsverantwoordelijke die een van de voormelde verwerkingen overweegt is vanaf de\ninwerkingtreding van deze beslissing verplicht een GEB uit te voeren alvorens de verwerking aan\nte vatten."},{"id":"e2","sourceId":"dpa-dpia-list-2019","passageId":"p-2bd2595cbfb4a8d325c24e23","quote":"wanneer gezondheidsgegevens van een betrokkene op geautomatiseerde wijze worden\ningezameld aan de hand van een actieve inplantbare medische voorziening 2 ;"}],"actor":{"text":"Controller considering one of the listed processing operations.","evidenceIds":["e1"]},"action":{"text":"Carry out a data protection impact assessment.","evidenceIds":["e1"]},"conditions":[{"text":"Automated collection of health data using an active implantable medical device.","evidenceIds":["e2"]}],"timing":[{"text":"Before starting processing.","evidenceIds":["e1"]}],"limitations":["Read archived Belgian DPA Decision 01/2019, points 6 and 8–11, and GDPR article 35; verify current list and factual processing purpose, scale, necessity and role. No automatic application to Flie or executable rule.","Original published text checked; screenshot rendering unavailable. Exact quotations reproduce archived Poppler extraction including line breaks and footnote markers. Empty exceptions does not establish absence of other rules."]}
```

## lk-b39f1a7d-e8d2-4c71-9a3b-f1e7a9c20001

- inputSha256: `ad48b0ca5aa776f14fc75f53f3222c73ffed702e90947e64646217393f49cc78`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-dbd6799109ecadcf5c259c64 (context), eu-cyber-resilience-act-2024-2847/p-f91a95196809d51478706d6b (cited), eu-cyber-resilience-act-2024-2847/p-12d3fe6a46ba66ba8254a970 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b39f1a7d-e8d2-4c71-9a3b-f1e7a9c20001","kind":"obligation","title":"CRA conformity assessment body liability insurance","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-f91a95196809d51478706d6b","quote":"Conformiteitsbeoordelingsinstanties sluiten een aansprakelijkheidsverzekering af, tenzij de wettelijke aansprakelijkheid op basis van het nationale recht door hun lidstaat wordt gedekt of de lidstaat zelf rechtstreeks verantwoordelijk is voor de conformiteitsbeoordeling."}],"actor":{"text":"Conformity assessment body","evidenceIds":["e1"]},"action":{"text":"Obtain liability insurance unless legal liability is covered by its Member State under national law or the Member State itself is directly responsible for conformity assessment.","evidenceIds":["e1"]},"limitations":["Verify product scope, operator role, Article 71 application dates, applicable conformity assessment module and implementing acts.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-bc71f0a2-a37b-4ce2-9d81-b6c21f3a0001

- inputSha256: `5262a5ffd4edd9701a264cb458a51ef4ece73c52e27beae5a41d063de1a62ade`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-9b6c83734bdd3f5fbca982dd (context), eu-cyber-resilience-act-2024-2847/p-1f46e27a2726ec6eec3d56d5 (cited), eu-cyber-resilience-act-2024-2847/p-7fceb1a0740aa96791f9d741 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc71f0a2-a37b-4ce2-9d81-b6c21f3a0001","kind":"obligation","title":"CRA module H planned quality system changes","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-1f46e27a2726ec6eec3d56d5","quote":"De fabrikant brengt de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte van elke voorgenomen wijziging van het kwaliteitssysteem."}],"actor":{"text":"Manufacturer using full quality assurance","evidenceIds":["e1"]},"action":{"text":"Notify notified body that approved quality system of each planned modification.","evidenceIds":["e1"]},"limitations":["Verify product scope, operator role, Article 71 application dates and applicability of Annex VIII module H.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c2b9e1a7-a71c-4bd3-9e82-c8d2a7f10009

- inputSha256: `f876cc56f44d3dce501857170d256b88cd94e08e7e160ebfc61dd7de676ca65e`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (cited), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c2b9e1a7-a71c-4bd3-9e82-c8d2a7f10009","kind":"deadline","title":"CRA Commission evaluation cycle","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3b488b4dd223d28584ceeb1e","quote":"Uiterlijk op 11 december 2030 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3b488b4dd223d28584ceeb1e","quote":"Die verslagen worden openbaar gemaakt."}],"actor":{"text":"European Commission","evidenceIds":["e1","e2"]},"action":{"text":"Submit public report evaluating and reviewing CRA to Parliament and Council by 11 December 2030 and every four years thereafter.","evidenceIds":["e1","e2"]},"limitations":["Verify product scope, application dates and subsequent acts.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c71e8a4b-e8d2-4c71-9a3b-f1e7a9c20002

- inputSha256: `0b3bf8fb65c1784cb401b6da959da6d37f0d1e4a3b8afb29209e52df460e7a41`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-07abeb13e4cb95d78b2ce8ca (context), eu-cyber-resilience-act-2024-2847/p-22d6d27f7da223a7098e26e8 (cited), eu-cyber-resilience-act-2024-2847/p-a36abb8c0ace6dfea98a2293 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c71e8a4b-e8d2-4c71-9a3b-f1e7a9c20002","kind":"obligation","title":"CRA notification application without accreditation certificate","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-22d6d27f7da223a7098e26e8","quote":"Wanneer de betrokken conformiteitsbeoordelingsinstantie geen accreditatiecertificaat kan overleggen, verschaft zij de aanmeldende autoriteit alle bewijsstukken die nodig zijn om haar conformiteit met de vereisten van artikel 39 te verifiëren en te erkennen en die geregeld te monitoren."}],"actor":{"text":"Conformity assessment body applying for notification","evidenceIds":["e1"]},"action":{"text":"If unable to provide an accreditation certificate, supply notifying authority all documentary evidence needed to verify, recognise and regularly monitor compliance with Article 39.","evidenceIds":["e1"]},"limitations":["Verify product scope, operator role, Article 71 application dates, applicable conformity assessment module and implementing acts.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c9d2e7a1-c7b1-48d3-9a2e-b7c1d9a30003

- inputSha256: `fc7ec3bd100d3308ecdde64deeecc61d1b297bf2e1af3b050c51956402b948ea`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-c8c6a2a7b7f4ca0d2a5813e5 (context), eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (cited), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c9d2e7a1-c7b1-48d3-9a2e-b7c1d9a30003","kind":"exception","title":"CRA and high-risk AI cybersecurity conformity","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-548a313d2e8b270ceb546eb7","quote":"Onverminderd de in artikel 15 van Verordening (EU) 2024/1689 vastgestelde vereisten inzake nauwkeurigheid en robuustheid worden producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die op grond van artikel 6 van die verordening als AI-systemen met een hoog risico worden aangemerkt, geacht in overeenstemming te zijn met de in artikel 15 van die verordening vastgestelde cyberbeveiligingsvereisten indien:"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-548a313d2e8b270ceb546eb7","quote":"die producten voldoen aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I;"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-548a313d2e8b270ceb546eb7","quote":"de door de fabrikant ingestelde processen voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I, en"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-548a313d2e8b270ceb546eb7","quote":"in de krachtens deze verordening afgegeven EU-conformiteitsverklaring wordt aangetoond dat het krachtens artikel 15 van Verordening (EU) 2024/1689 vereiste niveau van bescherming van de cyberbeveiliging wordt bereikt."}],"actor":{"text":"Manufacturer of covered product classified as high-risk AI","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Article 12(1) recognises conformity with AI Act Article 15 cybersecurity requirements when product meets Annex I Part I, manufacturer processes meet Part II, and CRA EU declaration demonstrates required cybersecurity protection; accuracy and robustness requirements remain.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Verify product scope, operator role, Article 71 application dates, applicable delegated acts and transitional provisions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d1b4e8c2-c7b1-48d3-9a2e-b7c1d9a30001

- inputSha256: `dc2f0aacbae0db4dc1701f3d54c5d8fa07ae562c4932e13c7f0bad96bd4b6415`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-53564e55618acf4aa73ab60f (context), eu-cyber-resilience-act-2024-2847/p-2dc03ba5e5ffec6f81844187 (cited), eu-cyber-resilience-act-2024-2847/p-2ce5951e53591bfc506c015a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1b4e8c2-c7b1-48d3-9a2e-b7c1d9a30001","kind":"obligation","title":"CRA critical product fallback conformity assessment","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-2dc03ba5e5ffec6f81844187","quote":"Indien er geen gedelegeerde handelingen als bedoeld in de eerste alinea van dit lid zijn vastgesteld, worden producten met digitale elementen met de belangrijkste functionaliteit van een productcategorie als vermeld in bijlage IV onderworpen aan de in artikel 32, lid 3, bedoelde conformiteitsbeoordelingsprocedures."}],"actor":{"text":"Manufacturer of product with core functionality in Annex IV","evidenceIds":["e1"]},"action":{"text":"Use Article 32(3) conformity assessment procedures where the delegated acts contemplated by Article 8(1) have not been adopted.","evidenceIds":["e1"]},"limitations":["Verify product scope, operator role, Article 71 application dates, applicable delegated acts and transitional provisions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d9a1f2c8-e8d2-4c71-9a3b-f1e7a9c20003

- inputSha256: `bc00baa21a70c9e3e95b2735462f76b9df8514f803af82e8dbd430945e4d15f3`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-ae81753b1dc892b0e30ee769 (context), eu-cyber-resilience-act-2024-2847/p-113b96859dd0143fa4935c38 (cited), eu-cyber-resilience-act-2024-2847/p-5caee56be61d9e69a6e9ae0b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d9a1f2c8-e8d2-4c71-9a3b-f1e7a9c20003","kind":"obligation","title":"CRA coordinated market surveillance sweeps","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-113b96859dd0143fa4935c38","quote":"Markttoezichtautoriteiten voeren gelijktijdige gecoördineerde controleacties (bezemacties) uit voor bepaalde producten met digitale elementen of categorieën daarvan om de naleving van deze verordening te controleren of inbreuken op deze verordening op te sporen."}],"actor":{"text":"Market surveillance authorities","evidenceIds":["e1"]},"action":{"text":"Conduct simultaneous coordinated checks on selected digital products or categories to verify compliance or detect infringements.","evidenceIds":["e1"]},"limitations":["Verify product scope, operator role, Article 71 application dates, applicable conformity assessment module and implementing acts.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-e9d7b1c2-a71c-4bd3-9e82-c8d2a7f1000a

- inputSha256: `e5d4ec9de0a69f949b2aadd6ada73acf1400a377a9d14ffdae1727b7ff6931bd`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-513dc82e2ef930f3c6265a15 (context), eu-cyber-resilience-act-2024-2847/p-b5d1a20ad356a35355a335ac (cited), eu-cyber-resilience-act-2024-2847/p-08e03d9828565794b19af93c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e9d7b1c2-a71c-4bd3-9e82-c8d2a7f1000a","kind":"definition","title":"CRA Annex IV smart meter gateway category","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b5d1a20ad356a35355a335ac","quote":"gateways voor slimme meters binnen slimme-metersystemen zoals gedefinieerd in artikel 2, punt 23), van Richtlijn (EU) 2019/944 van het Europees Parlement en de Raad ( 5 ) en andere apparaten voor geavanceerde beveiligingsdoeleinden, onder meer voor beveiligde cryptoverwerking"}],"actor":{"text":"Manufacturer assessing critical product category","evidenceIds":["e1"]},"action":{"text":"Annex IV includes gateways for smart meters in smart metering systems as defined in Directive 2019/944 Article 2(23) and other advanced security devices including secure cryptoprocessing.","evidenceIds":["e1"]},"conditions":[{"text":"Verify core functionality, technical descriptions and applicable Article 8 acts.","evidenceIds":["e1"]}],"limitations":["Verify product scope, application dates and subsequent acts.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f6d2a319-a37b-4ce2-9d81-b6c21f3a0002

- inputSha256: `35e8721a407a491857e7f15ee25289d16eb2a886962501c5a13864f8dbe7d7f0`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-9b6c83734bdd3f5fbca982dd (context), eu-cyber-resilience-act-2024-2847/p-1f46e27a2726ec6eec3d56d5 (cited), eu-cyber-resilience-act-2024-2847/p-7fceb1a0740aa96791f9d741 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f6d2a319-a37b-4ce2-9d81-b6c21f3a0002","kind":"obligation","title":"CRA module H periodic audits","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-1f46e27a2726ec6eec3d56d5","quote":"De aangemelde instantie verricht periodieke audits om te controleren of de fabrikant het kwaliteitssysteem onderhoudt en toepast en verstrekt de fabrikant een auditverslag."}],"actor":{"text":"Notified body","evidenceIds":["e1"]},"action":{"text":"Perform periodic audits to check manufacturer maintains and applies quality system and provide audit report.","evidenceIds":["e1"]},"limitations":["Verify product scope, operator role, Article 71 application dates and applicability of Annex VIII module H.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f8c1d3a7-e8d2-4c71-9a3b-f1e7a9c20005

- inputSha256: `59cf4aadf38cbe9892b2b2d662866ed76b793f913ba3a0f863957112e566cc64`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-4ac09ad9316a61757a17ff48 (context), eu-cyber-resilience-act-2024-2847/p-886c3c688a250dff41ac2763 (cited), eu-cyber-resilience-act-2024-2847/p-9b6c83734bdd3f5fbca982dd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8c1d3a7-e8d2-4c71-9a3b-f1e7a9c20005","kind":"obligation","title":"CRA full quality assurance documentation","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-886c3c688a250dff41ac2763","quote":"Het kwaliteitssysteem waarborgt dat de producten met digitale elementen voldoen aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I en dat de door de fabrikant ingestelde procedures inzake de respons op kwetsbaarheden voldoen aan de cyberbeveiligingsvereisten van deel II van bijlage I."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-886c3c688a250dff41ac2763","quote":"Alle door de fabrikant vastgestelde elementen, vereisten en bepalingen worden systematisch en geordend gedocumenteerd in de vorm van schriftelijk vastgelegde beleidsmaatregelen, procedures en instructies."}],"actor":{"text":"Manufacturer using module H","evidenceIds":["e1","e2"]},"action":{"text":"Maintain a quality system ensuring Annex I Part I product compliance and Part II vulnerability response compliance, systematically documenting policies, procedures and instructions in writing.","evidenceIds":["e1","e2"]},"limitations":["Verify product scope, operator role, Article 71 application dates, applicable conformity assessment module and implementing acts.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### privacy-act-2018 p-264ffe75aaa351d621def37b (context by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
Art. 220. � 1. De betrokkene heeft het recht om een orgaan, een organisatie, of een vereniging zonder winstoogmerk de opdracht te geven een klacht namens hem in te dienen en namens hem de administratieve of gerechtelijke beroepen uit te oefenen, hetzij aan de bevoegde toezichthoudende autoriteit, hetzij aan de rechterlijke macht als bepaald in de bijzondere wetten, het Gerechtelijk Wetboek en het Wetboek van strafvordering.
� 2. Bij de geschillen voorzien in paragraaf 1, moet een orgaan, een organisatie of een vereniging zonder winstoogmerk :
1� op geldige wijze zijn opgericht in overeenstemming met de Belgische wetgeving;
2� rechtspersoonlijkheid bezitten;
3� statutaire doelstellingen van openbaar belang hebben;
4� actief zijn op het gebied van de bescherming van de rechten en vrijheden van de betrokkenen in het kader van de bescherming van de persoonsgegevens en dit sedert ten minste drie jaar.
� 3. Het orgaan, de organisatie of vereniging zonder winstoogmerk bewijst door de voorlegging van haar activiteitenverslagen of van enig ander stuk, dat zijn activiteit minstens drie jaar effectief is geweest, dat het overeenstemt met haar maatschappelijk doel en dat deze activiteit betrekking heeft op de bescherming van persoonsgegevens.
TITEL 6. - Sancties
HOOFDSTUK I. - Administratieve sancties
```

### privacy-act-2018 p-5c476ae8a8995b15d860c98e (cited by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
Art. 221. � 1. De corrigerende bevoegdheden van de toezichthoudende autoriteit krachtens artikel 58.2 van de Verordening zijn tevens van toepassing op de artikelen 7 tot 10, 20 tot 24, 28 tot 70 van titel 2 en op titel 4 van deze wet.
Onverminderd bijzondere bepalingen, is het eerste lid niet van toepassing op de verwerkingen van door artikel 26, 7�, b), bedoelde bevoegde overheden in de uitoefening van hun rechterlijke taken.
� 2. Het artikel 83 van de Verordening is niet van toepassing op de overheid en hun aangestelden of gemachtigden, tenzij het gaat om een publiekrechtelijke rechtspersoon die goederen of diensten aanbiedt op een markt.
HOOFDSTUK II. - Strafsancties
```

### privacy-act-2018 p-d69a791731925672e87d4297 (context by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
Art. 222.De verwerkingsverantwoordelijke of de verwerker, zijn aangestelde of gemachtigde, de bevoegde overheid, zoals bedoeld in titels 1 en 2, wordt gestraft met een [1 straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 120.000 euro bedraagt]1 wanneer :
1� de persoonsgegevens verwerkt worden zonder wettelijke basis in overeenstemming met artikel 6 van de Verordening en de artikelen 29, � 1, en 33, � 1, van deze wet, inbegrepen de voorwaarden voor de toestemming en verdere verwerking;
2� de persoonsgegevens verwerkt worden in overtreding van de voorwaarden opgelegd door artikel 5 van de Verordening en artikel 28 van deze wet, met ernstige nalatigheid of kwaadwillig;
3� de verwerking waartegen ingevolge artikel 21.1 van de Verordening bezwaar is gemaakt, wordt gehandhaafd zonder dwingende wettige redenen;
4� de doorgifte van persoonsgegevens aan een ontvanger in een derde land of een internationale organisatie, gebeurt in overtreding van de waarborgen, voorwaarden of uitzonderingen voorzien in de artikelen 44 tot 49 van de Verordening of de artikelen 66 tot 70 van deze wet met ernstige nalatigheid of kwaadwillig;
5� de door de toezichthoudende autoriteit vastgestelde corrigerende maatregel voor de tijdelijke of definitieve beperking van stromen in overeenstemming met artikel 58.2.f) van de Verordening niet wordt gerespecteerd;
6� de door de toezichthoudende autoriteit vastgestelde corrigerende maatregel in de zin van artikel 58.2.d) van de Verordening niet wordt gerespecteerd;
7� de wettelijke verificatie- en controle-opdrachten van de bevoegde toezichthoudende overheid, haar leden of deskundigen werden belemmerd;
8� weerspannigheid, in de zin van artikel 269 van het Strafwetboek, werd gepleegd ten aanzien van de leden van de toezichthoudende autoriteit;
9� de certificering bedoeld in artikel 42 van de Verordening wordt opge�ist of certificeringszegels voor gegevensbescherming worden openbaar gebruikt, ook al zijn die certificeringen, zegels of merktekens niet afgeleverd door een geaccrediteerde entiteit of worden ze gebruikt nadat de geldigheid van de certificering, de zegel of het merkteken is verlopen;
10� de certificering bedoeld in artikel 42 van de Verordening is verkregen op basis van valse documenten of onjuiste documenten;
11� taken worden uitgevoerd als een certificeringsorgaan, ook al is deze niet geaccrediteerd door de bevoegde nationale accreditatie-instantie;
12� het certificeringsorgaan niet voldoet aan de beginselen en taken waaraan het onderworpen is, zoals bepaald in de artikelen 42 en 43 van de Verordening;
13� de taken van het in artikel 41 van de Verordening bedoelde orgaan worden uitgevoerd zonder accreditatie van de bevoegde toezichthoudende autoriteit;
14� het geaccrediteerde orgaan bedoeld in artikel 41 van de Verordening niet de passende maatregelen heeft genomen in geval van een inbreuk op de gedragscode zoals bedoeld in artikel 41.4 van de Verordening.
----------
(1)<W 2026-03-30/01, art. 194, 009; Inwerkingtreding : 01-09-2026>
```

### privacy-act-2018 p-8b8065743395230c54491edd (context by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
Art. 4. � 1. Deze wet is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker op het Belgische grondgebied, ongeacht of de verwerking al dan niet op het Belgische grondgebied plaatsvindt.
� 2. Deze wet is van toepassing op de verwerking van persoonsgegevens van betrokkenen die zich op het Belgische grondgebied bevinden, door een niet in de Europese Unie gevestigde verwerkingsverantwoordelijke of verwerker, wanneer de verwerking verband houdt met :
1� het aanbieden van goederen of diensten aan deze betrokkenen op het Belgische grondgebied, ongeacht of een betaling door de betrokkenen is vereist; of
2� het monitoren van het gedrag van deze personen, voor zover dit gedrag op het Belgische grondgebied plaatsvindt.
� 3. In afwijking van paragraaf 1, wanneer de verwerkingsverantwoordelijke gevestigd is in een lidstaat van de Europese Unie en beroep doet op een verwerker met vestiging op het Belgische grondgebied is het recht van de lidstaat in kwestie van toepassing op de verwerker voor zover de verwerking plaatsvindt op het grondgebied van deze lidstaat.
� 4. Deze wet is van toepassing op de verwerking van persoonsgegevens door een verwerkingsverantwoordelijke die niet op het Belgische grondgebied is gevestigd, maar op een plaats waar krachtens het internationaal publiekrecht het Belgische recht van toepassing is.
```

### privacy-act-2018 p-b5d98621ecd749c2b646b1b0 (cited by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
Art. 5. De definities van de Verordening zijn van toepassing.
Voor de toepassing van deze wet wordt verstaan onder "overheid" :
1� de Federale Staat, de deelstaten en lokale overheden;
2� de rechtspersonen van publiek recht die van de Federale Staat, de deelstaten of lokale overheden afhangen;
3� de personen, ongeacht hun vorm en aard, die :
- opgericht zijn met het specifieke doel te voorzien in behoeften van algemeen belang die niet van industri�le of commerci�le aard zijn; en
- rechtspersoonlijkheid hebben; en
- waarvan hetzij de activiteiten in hoofdzaak door de overheden of instellingen vermeld in de bepalingen onder 1� of 2�, worden gefinancierd, hetzij het beheer onderworpen is aan toezicht door deze overheden of instellingen, hetzij de leden van het bestuursorgaan, leidinggevend orgaan of toezichthoudend orgaan voor meer dan de helft door deze overheden of instellingen zijn aangewezen;
4� de verenigingen bestaande uit ��n of meer overheden als bedoeld in de bepalingen onder 1�, 2� of 3�.
TITEL 1. - De bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens
HOOFDSTUK I. - Algemene bepaling
```

### privacy-act-2018 p-08d774e8e8b3e5707d4eff58 (context by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
Art. 6. Onverminderd bijzondere bepalingen, geeft deze titel uitvoering aan de Verordening.
HOOFDSTUK II. - Beginselen van verwerking
```

### gdpr-2016-679 p-e3bb239faac144216c22c0ff (context by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
i)
de naleving van de in artikel 58, lid 2, genoemde maatregelen, voor zover die eerder ten aanzien van de verwerkingsverantwoordelijke of de verwerker in kwestie met betrekking tot dezelfde aangelegenheid zijn genomen;
j)
het aansluiten bij goedgekeurde gedragscodes overeenkomstig artikel 40 of van goedgekeurde certificeringsmechanismen overeenkomstig artikel 42; en
k)
elke andere op de omstandigheden van de zaak toepasselijke verzwarende of verzachtende factor, zoals gemaakte financiële winsten, of vermeden verliezen, die al dan niet rechtstreeks uit de inbreuk voortvloeien.
3. Indien een verwerkingsverantwoordelijke of een verwerker opzettelijk of uit nalatigheid met betrekking tot dezelfde of daarmee verband houdende verwerkingsactiviteiten een inbreuk pleegt op meerdere bepalingen van deze verordening, is de totale geldboete niet hoger dan die voor de zwaarste inbreuk.
4. Inbreuken op onderstaande bepalingen zijn overeenkomstig lid 2 onderworpen aan administratieve geldboeten tot 10 000 000 EUR of, voor een onderneming, tot 2 % van de totale wereldwijde jaaromzet in het voorgaande boekjaar, indien dit cijfer hoger is:
a)
de verplichtingen van de verwerkingsverantwoordelijke en de verwerker overeenkomstig de artikelen 8, 11, 25 tot en met 39, en 42 en 43;
b)
de verplichtingen van het certificeringsorgaan overeenkomstig de artikelen 42 en 43;
c)
de verplichtingen van het toezichthoudend orgaan overeenkomstig artikel 41, lid 4.
5. Inbreuken op onderstaande bepalingen zijn overeenkomstig lid 2 onderworpen aan administratieve geldboeten tot 20 000 000 EUR of, voor een onderneming, tot 4 % van de totale wereldwijde jaaromzet in het voorgaande boekjaar, indien dit cijfer hoger is:
a)
de basisbeginselen inzake verwerking, met inbegrip van de voorwaarden voor toestemming, overeenkomstig de artikelen 5, 6, 7 en 9;
b)
de rechten van de betrokkenen overeenkomstig de artikelen 12 tot en met 22;
c)
```

### gdpr-2016-679 p-3d3fa949d040e296a095c05e (cited by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
de doorgiften van persoonsgegevens aan een ontvanger in een derde land of een internationale organisatie overeenkomstig de artikelen 44 tot en met 49;
d)
alle verplichtingen uit hoofde van krachtens hoofdstuk IX door de lidstaten vastgesteldrecht;
e)
niet-naleving van een bevel of een tijdelijke of definitieve verwerkingsbeperking of een opschorting van gegevensstromen door de toezichthoudende autoriteit overeenkomstig artikel 58, lid 2, of niet-verlening van toegang in strijd met artikel 58, lid 1.
6. Niet-naleving van een bevel van de toezichthoudende autoriteit als bedoeld in artikel 58, lid 2, is overeenkomstig lid 2 van dit artikel onderworpen aan administratieve geldboeten tot 20 000 000 EUR of, voor een onderneming, tot 4 % van de totale wereldwijde jaaromzet in het voorgaande boekjaar, indien dit cijfer hoger is.
7. Onverminderd de bevoegdheden tot het nemen van corrigerende maatregelen van de toezichthoudende autoriteiten overeenkomstig artikel 58, lid 2, kan elke lidstaat regels vaststellen betreffende de vraag of en in hoeverre administratieve geldboeten kunnen worden opgelegd aan in die lidstaat gevestigde overheidsinstanties en overheidsorganen.
8. De uitoefening door de toezichthoudende autoriteit van haar bevoegdheden uit hoofde van dit artikel is onderworpen aan passende procedurele waarborgen overeenkomstig het Unierecht en het lidstatelijke recht, waaronder een doeltreffende voorziening in rechte en eerlijke rechtsbedeling.
9. Wanneer het rechtsstelsel van de lidstaat niet voorziet in administratieve geldboeten, kan dit artikel aldus worden toegepast dat geldboeten worden geïnitieerd door de bevoegde toezichthoudende autoriteit en opgelegd door bevoegde nationale gerechten, waarbij wordt gewaarborgd dat deze rechtsmiddelen doeltreffend zijn en eenzelfde effect hebben als de door toezichthoudende autoriteiten opgelegde administratieve geldboeten. De boeten zijn in elk geval doeltreffend, evenredig en afschrikkend. Die lidstaten delen de Commissie uiterlijk op 25 mei 2018 de wetgevingsbepalingen mee die zij op grond van dit lid vaststellen, alsmede onverwijld alle latere wijzigingen daarvan en alle daarop van invloed zijnde wijzigingswetgeving.
```

### gdpr-2016-679 p-6a8d2ca0498f7dd225075d26 (context by lk-348062cd-d180-41f7-9217-5d5bbbb6ff63)

```text
Artikel 84
Sancties
1. De lidstaten stellen de regels inzake andere sancties vast die van toepassing zijn op inbreuken op deze verordening, in het bijzonder op inbreuken die niet aan administratieve geldboeten onderworpen zijn overeenkomstig artikel 83, en treffen alle nodige maatregelen om ervoor te zorgen dat zij worden toegepast. Die sancties zijn doeltreffend, evenredig en afschrikkend.
2. Elke lidstaat deelt de Commissie uiterlijk op 25 mei 2018 de overeenkomstig lid 1 vastgestelde wetgevingsbepalingen mee, alsook onverwijld alle latere wijzigingen daarvan.
HOOFDSTUK IX
Bepalingen in verband met specifieke situaties op het gebied van gegevensverwerking
```

### economic-law-code-2013 p-d28563fbd22cdab8c909bdcd (context by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
Onderafdeling 8. - [1 Sluiten van de kredietovereenkomst.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
```

### economic-law-code-2013 p-4cd6bfec28816eb40214cf42 (cited by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
Art. VII.134.[1 � 1. De kredietovereenkomst wordt gesloten door de handmatige handtekening of de elektronische ondertekening, van alle contracterende partijen en wordt opgesteld op een [3 duurzame gegevensdrager]3 die het geheel van alle contractuele voorwaarden en vermeldingen bedoeld in dit artikel bevat. Elke overeenkomstsluitende partij die een onderscheiden belang heeft, krijgt een exemplaar van de kredietovereenkomst. De kredietbemiddelaar ontvangt een afschrift van het kredietaanbod of, desgevallend, van de kredietovereenkomst.
De elektronische ondertekening bedoeld in het eerste lid gebeurt :
[2 - door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG;
- of door een andere elektronische handtekening, die de identiteit van de partijen, hun instemming met de inhoud van de kredietovereenkomst en het behoud van de integriteit van deze overeenkomst verzekert. De Koning kan hiertoe criteria bepalen. In geval van betwisting is het aan de kredietgever om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.]2
Het aflossingsplan bedoeld in � 3, 4�, van dit artikel, maakt integraal deel uit van de kredietovereenkomst.
Bij een kredietopening met een roerende bestemming en onderworpen aan het herroepingsrecht, laat de consument zijn handtekening voorafgaan door de vermelding van het kredietbedrag : "Gelezen en goedgekeurd voor... euro op krediet.". Bij alle overige kredietovereenkomsten met een roerende bestemming en onderworpen aan het herroepingsrecht laat de consument zijn handtekening voorafgaan door de vermelding van het totale door de consument terug te betalen bedrag : "Gelezen en goedgekeurd voor... euro terug te betalen.". In beide gevallen vermeldt de consument de datum en het juiste adres van de ondertekening van het contract.
� 2. De kredietovereenkomst of, desgevallend, het kredietaanbod, vermeldt op beknopte en duidelijke wijze :
1� het soort krediet;
2� de naam, voornaam, geboorteplaats en -datum alsook de woonplaats van de consument en, desgevallend, de personen die een zekerheid stellen;
3� de identiteit van de kredietgever met inbegrip van zijn ondernemingsnummer, zijn geografisch adres dat relevant is voor de betrekkingen met de consument evenals de benaming en het adres van het bevoegde toezichthoudend bestuur bij de FOD Economie;
4� desgevallend, de identiteit van de kredietbemiddelaar met inbegrip van zijn ondernemingsnummer, zijn geografisch adres dat relevant is voor de betrekkingen met de consument evenals de benaming en het adres van het bevoegde toezichthoudend bestuur bij de FOD Economie;
5� de duur van de kredietovereenkomst;
6� het kredietbedrag en de voorwaarden voor kredietopneming;
7� de periodieke rentevoet, de debetrentevoet, de voorwaarden die de toepassing van deze rentevoeten regelen en, bij veranderlijke rentevoeten de oorspronkelijke waarde van de referte-index of debetrentevoet, en de termijnen, voorwaarden en procedures voor wijziging ervan. Indien naargelang van de verschillende omstandigheden verschillende debetrentevoeten worden toegepast, wordt deze informatie met betrekking tot alle toepasselijke rentevoeten verstrekt;
8� het jaarlijkse kostenpercentage en het totale door de consument te betalen bedrag, berekend bij het sluiten van de kredietovereenkomst. Alle bij de berekening van dit percentage gebruikte veronderstellingen worden vermeld. De vermelding in het door het consument aanvaarde kredietaanbod van het jaarlijkse kostenpercentage met alle veronderstellingen volstaat en dient niet hernieuwd te worden in de authentieke akte die de totstandkoming van de kredietovereenkomst bevestigt;
9� de te volgen procedure om een einde te stellen aan de kredietovereenkomst;
10� de clausule : "Deze overeenkomst maakt het voorwerp uit van registratie in de Centrale voor Kredieten aan Particulieren overeenkomstig artikel VII.148 van boek VII van het Wetboek van economisch recht";
11� de doeleinden van de verwerking in de Centrale;
12� de naam van de Centrale;
13� het bestaan van een recht op toegang, op verbetering en op uitwissing van de gegevens alsook de bewaartermijnen van deze laatste;
```

### economic-law-code-2013 p-eecbf18074f3cb448e70b4e7 (context by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
14� desgevallend, de dossierkosten.
� 3. Naast de informatie bedoeld in � 2, vermeldt de kredietovereenkomst of, desgevallend het kredietaanbod, op beknopte en duidelijke wijze :
1� indien over het krediet door middel van een betaalinstrument kan worden beschikt, de regelen toepasselijk krachtens de wetgeving op de betalingsdiensten in geval van verlies, diefstal of onrechtmatig gebruik van de kaart of titel, evenals, desgevallend, het maximum bedrag ten belope waarvan de consument het risico draagt voortvloeiend uit onrechtmatig gebruik ervan door een derde;
2� in geval van een krediet in de vorm van uitstel van betaling voor een goed of een dienst of van gelieerde kredietovereenkomsten, het goed of de dienst en de contante prijs daarvan;
3� de termijnbedragen, de betalingstermijnen en het aantal van de door de consument te verrichten betalingen, met inbegrip van een eventueel voorschot en, in voorkomend geval, de volgorde waarin de betalingen aan de verschillende openstaande saldi tegen verschillende debetrentevoeten worden toegerekend met het oog op aflossing;
4� in geval van aflossing van kapitaal, de termijnbedragen bestaande uit de aflossingsstorting en de intresten evenals de tijdstippen waarop en de voorwaarden waaronder deze bedragen moeten worden betaald. Het bijgevoegde aflossingsplan geeft de samenstelling van ieder termijnbedrag aan, alsook het verschuldigd blijvend saldo na iedere betaling.
Wanneer een vermindering van de periodieke rentevoet wordt toegestaan, geeft het aflossingsplan de te betalen termijnbedragen evenals de verschuldigde saldi aan, rekening houdend met die vermindering. Wijzigt de vermindering, dan wordt een nieuw aflossingsplan medegedeeld, dat met de wijzigingen rekening houdt;
5� bij wedersamenstelling van het kapitaal, de tijdstippen waarop en de voorwaarden waaronder de intresten dienen betaald en de wedersamenstellende betalingen dienen uitgevoerd te worden en de verbintenis dat het kapitaal van het toegevoegd contract zal aangewend worden voor de terugbetaling van het opgenomen kredietbedrag.
Indien voor eenzelfde kapitaal meerdere wijzen van aflossing of wedersamenstelling worden gebruikt, duidt de kredietovereenkomst aan op welk gedeelte van het kapitaal elke wijze betrekking heeft.
Wanneer noch aflossing noch wedersamenstelling van het kapitaal is bedongen, vermeldt de kredietovereenkomst de tijdstippen en de voorwaarden van betaling van de intresten en terugkerende en niet terugkerende kosten;
6� de eventuele kosten voor het aanhouden van een of meer rekeningen voor de boeking van zowel betalingen als kredietopnemingen, tenzij het openen van een rekening facultatief is, tezamen met de kosten voor het gebruik van een betaalmiddel voor zowel betalingen als kredietopnemingen, andere uit de kredietovereenkomst voortvloeiende kosten, alsmede de voorwaarden waaronder die kosten kunnen worden gewijzigd overeenkomstig artikel VII.145;
7� de op het tijdstip van het sluiten van de kredietovereenkomst geldende nalatigheidsintrestvoet ingeval van betalingsachterstand, de wijzigingsmodaliteiten van deze rentevoet en, in voorkomend geval, de kosten van niet-nakoming;
8� een waarschuwing betreffende de gevolgen van wanbetaling;
9� desgevallend, dat notariskosten in rekening worden gebracht;
10� desgevallend, de gevraagde zekerheden en verzekeringen;
11� het al dan niet bestaan van een herroepingsrecht en de termijn voor de uitoefening daarvan, alsmede andere uitoefeningsvoorwaarden, zoals informatie over de verplichting voor de consument om overeenkomstig artikel VII.138, het opgenomen kapitaal en de rente terug te betalen en het bedrag van de rente per dag;
12� informatie over de uit artikel VII.147/6 voortvloeiende rechten en de voorwaarden voor de uitoefening daarvan;
13� het recht op vervroegde terugbetaling, de te volgen procedure alsmede, in voorkomend geval, informatie over het recht van de kredietgever op een vergoeding en de wijze waarop deze vergoeding wordt bepaald met inbegrip van de modaliteiten bedoeld in artikel VII.147/11, � 3, in geval van wedersamenstelling van het kapitaal;
14� de klachten- en de buitengerechtelijke beroepsprocedures die voor de consument overeenkomstig boek XVI openstaan met inbegrip van het geografisch adres van de instelling waartoe de consument zijn klachten kan richten, waaronder de benaming en het adres van de Algemene Directie Economische Inspectie bij de FOD Economie;
15� in voorkomend geval, de overige bedingen en contractvoorwaarden.
```

### dpa-dpia-list-2019 p-e44a31f99e795318033d2914 (context by lk-51fb1c50-2f4e-43bd-a840-994e2016a668)

```text
Artikel 4(14) van de AVG definieert “biometrische gegevens” als persoonsgegevens die het resultaat zijn van een specifieke
technische verwerking met betrekking tot de fysieke, fysiologische of gedragsgerelateerde kenmerken van een natuurlijke
persoon op grond waarvan eenduidige identificatie van die natuurlijke persoon mogelijk is of wordt bevestigd, zoals
gezichtsafbeeldingen of vingerafdrukgegevens.
2
Het gaat om elke actieve medische voorziening die is ontworpen om geheel of gedeeltelijk te worden ingeplant in het menselijk
lichaam of in een natuurlijke opening en bedoeld is om er te blijven na de interventie.
3
De bijzondere categorieën gegevens omvatten, overeenkomstig artikel 9 van de AVG, in het bijzonder persoonsgegevens over
ras of etnische afkomst, politieke opvattingen, religieuze of levensbeschouwelijke overtuigingen, lidmaatschap van een vakbond,
alsook de verwerking van genetische gegevens, biometrische gegevens met het oog op de unieke identificatie van een
natuurlijke persoon, gegevens over de gezondheid of gegevens met betrekking tot iemands seksueel gedrag of seksuele
gerichtheid.
Beslissing AS 01/2019 - 4/5
huishoudelijke apparaten, connected toys, smart cities, slimme energiemeters, enz.) en deze
verwerking dient om de economische situatie, de gezondheid, de persoonlijke voorkeuren of
interesses, betrouwbaarheid of gedrag, locatie of verplaatsingen van natuurlijke personen te
analyseren of te voorspellen;
7) wanneer er sprake is van een grootschalige en/of systematische verwerking van telefonie-,
internet- of andere communicatiegegevens, metagegevens of locatiegegevens van of
```

### dpa-dpia-list-2019 p-85e7f21af37880d130053f61 (cited by lk-51fb1c50-2f4e-43bd-a840-994e2016a668)

```text
herleidbaar tot natuurlijke personen (bijvoorbeeld wifi-tracking of verwerking van
locatiegegevens van reizigers in het openbaar vervoer) wanneer de verwerking niet strikt
noodzakelijk is voor een door de betrokkene gevraagde dienst;
8) wanneer er sprake is van grootschalige verwerkingen van persoonsgegevens waarbij op
systematische wijze via geautomatiseerde verwerking gedrag 4 van natuurlijke personen
geobserveerd, verzameld, vastgelegd of beïnvloed wordt, inclusief voor
advertentiedoeleinden.
7. Deze lijst gaat als bijlage bij de Aanbeveling 01/2018 en vervangt de ontwerplijst die voorheen
was bijgevoegd.
8. De verwerkingsverantwoordelijke die een van de voormelde verwerkingen overweegt is vanaf de
inwerkingtreding van deze beslissing verplicht een GEB uit te voeren alvorens de verwerking aan
te vatten.
9. Het Algemeen secretariaat vestigt de aandacht van de verwerkingsverantwoordelijken op het feit
dat het ontbreken van een type verwerkingsactiviteit in de bovenstaande lijst, niet uitsluit dat een
GEB dient te worden uitgevoerd. Het gaat erom rekening te houden met de artikelen 35.1 en 35.3.
10. Het Algemeen secretariaat vestigt er nog de aandacht op dat deze lijsten evolutief zijn en
aangepast kunnen worden wanneer blijkt dat zij hun beoogde doel niet bereiken. Artikel 10 van
het RIO bepaalt immers « Zesmaandelijks wordt de lijst desgevallend geactualiseerd, o.m. in
functie van de evolutie van nieuwe technologieën ».
4
```

### dpa-dpia-list-2019 p-9dec58f51e4ce26b19c9112d (context by lk-51fb1c50-2f4e-43bd-a840-994e2016a668)

```text
Bijv. kijk-, luister-, surf-, klik-, fysiek-, of aankoopgedrag.
Beslissing AS 01/2019 - 5/5
11. De huidige beslissing zal gepubliceerd worden op de website van de GBA en zal in
werking treden op 1 april 2019.
(get.) An Machtens (get.) Willem Debeuckelaere
Wnd. administrateur Voorzitter
Directeur van het algemeen secretariaat
```

### dpa-dpia-list-2019 p-2bbc310631ed9488a643713d (context by lk-51fb1c50-2f4e-43bd-a840-994e2016a668)

```text
dienen die opnieuw werd herwerkt, rekening houdend met de verkregen feedback en met artikel
35 en de richtsnoeren van de Groep 29. Zodoende kon zij op 28 februari 2018 haar aanbeveling .
01/2018 goedkeuren waarbij onder meer een ontwerplijst was gevoegd met .
verwerkingsactiviteiten die de verplichte uitvoering van een GEB impliceren. .
3. De Autoriteit heeft dit ontwerp vervolgens geratificeerd teneinde het voor advies voor te leggen
aan het Comité, conform de procedure van artikel 64 van de AVG.
4. Op 25 september 2018 heeft het Comité een advies uitgebracht dat wijzigingen impliceert aan de
ontwerplijst die door de Commissie werd goedgekeurd en vervolgens door de Autoriteit
geratificeerd.
Beslissing AS 01/2019 - 3/5
5. Het Algemeen secretariaat, overeenkomstig artikel 20, §1, 2° van de WOG belast met het opstellen
van de lijst betreffende de GEB, heeft aldus rekening gehouden met de door het Comité in zijn
advies geformuleerde opmerkingen en bedenkingen, alsook met de door de Groep 29 in zijn
richtsnoeren weerhouden criteria en legde een aangepaste ontwerplijst voor aan het Comité.
6. Na validering door dit laatste en raadpleging van het Directiecomité van de Autoriteit, keurt het
Algemeen secretariaat met onderhavige beslissing de volgende lijst goed:
1) wanneer de verwerking gebruik maakt van biometrische gegevens1 met het oog op de unieke
identificatie van betrokkenen die zich in een openbare ruimte bevinden of in privéruimten die
toegankelijk zijn voor het publiek;
2) wanneer persoonsgegevens ingezameld worden bij derden om vervolgens in aanmerking te
```

### dpa-dpia-list-2019 p-2bd2595cbfb4a8d325c24e23 (cited by lk-51fb1c50-2f4e-43bd-a840-994e2016a668)

```text
worden genomen bij de beslissing om een welbepaalde dienstverleningsovereenkomst met
een natuurlijke persoon te weigeren of stop te zetten;
3) wanneer gezondheidsgegevens van een betrokkene op geautomatiseerde wijze worden
ingezameld aan de hand van een actieve inplantbare medische voorziening 2 ;
4) wanneer er op grote schaal gegevens ingezameld worden bij derden teneinde de
economische situatie, gezondheid, persoonlijke voorkeuren of interesses, betrouwbaarheid
of gedrag, locatie of verplaatsingen van natuurlijke personen te analyseren of voorspellen;
5) wanneer er op systematische wijze bijzondere categorieën van persoonsgegevens in de zin
van artikel 9 van de AVG3 of gegevens van zeer persoonlijke aard (zoals gegevens over
armoede, werkloosheid, betrokkenheid van jeugdzorg of maatschappelijk werk, gegevens
omtrent huishoudelijke en privé-activiteiten, locatiegegevens) systematisch worden
uitgewisseld tussen meerdere verwerkingsverantwoordelijken;
6) wanneer er sprake is van een grootschalige verwerking van gegevens die gegeneerd worden
door middel van toestellen met sensoren die via het internet of via een ander medium
gegevens versturen (‘internet of things’- toepassingen, zoals slimme televisies, slimme
1
```

### eu-cyber-resilience-act-2024-2847 p-dbd6799109ecadcf5c259c64 (context by lk-b39f1a7d-e8d2-4c71-9a3b-f1e7a9c20001)

```text
Artikel 39
Vereisten met betrekking tot aangemelde instanties
1.
Om te kunnen worden aangemeld, voldoen conformiteitsbeoordelingsinstanties aan de vereisten van de leden 2 tot en met 12.
2.
Een conformiteitsbeoordelingsinstantie is naar nationaal recht opgericht en heeft rechtspersoonlijkheid.
3.
Een conformiteitsbeoordelingsinstantie is een derde partij die onafhankelijk is van de door haar beoordeelde organisaties of producten met digitale elementen.
Een instantie die lid is van een ondernemersorganisatie of van een beroepsvereniging die ondernemingen vertegenwoordigt die betrokken zijn bij het ontwerp, de ontwikkeling, de productie, de levering, de assemblage, het gebruik of het onderhoud van producten met digitale elementen die zij beoordeelt, kan als een dergelijke derde partij worden beschouwd, op voorwaarde dat haar onafhankelijkheid en de afwezigheid van belangenconflicten worden aangetoond.
4.
Een conformiteitsbeoordelingsinstantie, haar hoogste leidinggevenden en het personeel dat de conformiteitsbeoordelingstaken verricht, zijn niet de ontwerper, ontwikkelaar, fabrikant, leverancier, importeur, distributeur, installateur, koper, eigenaar, gebruiker of onderhouder van de door hen beoordeelde producten met digitale elementen, noch de gemachtigde vertegenwoordiger van één van die partijen. Dat vormt echter geen beletsel voor het gebruik van beoordeelde producten die nodig zijn voor de activiteiten van de conformiteitsbeoordelingsinstantie of voor het gebruik van dergelijke producten voor persoonlijke doeleinden.
Een conformiteitsbeoordelingsinstantie, haar hoogste leidinggevenden en het personeel dat de conformiteitsbeoordelingstaken verricht, zijn niet rechtstreeks of als vertegenwoordiger van de betrokken partijen betrokken bij het ontwerpen, ontwikkelen, vervaardigen, importeren, distribueren, verhandelen, installeren, gebruiken of onderhouden van de door hen beoordeelde producten met digitale elementen. Zij voeren geen activiteiten uit die hun onafhankelijk oordeel of hun integriteit met betrekking tot de conformiteitsbeoordelingsactiviteiten waarvoor zij zijn aangemeld, in het gedrang kunnen brengen. Dat geldt met name voor adviesdiensten.
Conformiteitsbeoordelingsinstanties zorgen ervoor dat de activiteiten van hun dochterondernemingen of onderaannemers geen afbreuk doen aan de vertrouwelijkheid, objectiviteit of onpartijdigheid van hun conformiteitsbeoordelingsactiviteiten.
5.
Conformiteitsbeoordelingsinstanties en hun personeel voeren de conformiteitsbeoordelingsactiviteiten uit met de hoogste mate van professionele integriteit en met de vereiste technische bekwaamheid op het specifieke gebied, zonder druk of aansporing, met name van financiële aard, die hun oordeel of de resultaten van hun conformiteitsbeoordelingsactiviteiten kunnen beïnvloeden, met name van personen of groepen van personen die belang hebben bij de resultaten van die activiteiten.
6.
Een conformiteitsbeoordelingsinstantie is in staat alle in bijlage VIII bedoelde conformiteitsbeoordelingstaken te verrichten waarvoor zij is aangemeld, ongeacht of die taken door de conformiteitsbeoordelingsinstantie zelf dan wel namens haar en onder haar verantwoordelijkheid worden verricht.
Een conformiteitsbeoordelingsinstantie beschikt te allen tijde, voor elke conformiteitsbeoordelingsprocedure en voor elke soort of elke categorie producten met digitale elementen waarvoor zij is aangemeld, over:
a)
het nodige personeel met technische kennis en voldoende passende ervaring om de conformiteitsbeoordelingstaken te verrichten;
```

### eu-cyber-resilience-act-2024-2847 p-f91a95196809d51478706d6b (cited by lk-b39f1a7d-e8d2-4c71-9a3b-f1e7a9c20001)

```text
b)
de nodige beschrijvingen van de procedures voor de uitvoering van de conformiteitsbeoordeling, waarbij de transparantie en de mogelijkheid tot reproductie van die procedures worden gewaarborgd. Zij beschikt over een gepast beleid en geschikte procedures om een onderscheid te maken tussen taken die zij als aangemelde instantie verricht en andere activiteiten;
c)
de nodige procedures voor de uitoefening van haar activiteiten die naar behoren rekening houden met de omvang van een onderneming, de sector waarin die actief is, haar structuur, de mate van complexiteit van de producttechnologie in kwestie en het massa- of seriële karakter van het productieproces.
Een conformiteitsbeoordelingsinstantie beschikt over de middelen die nodig zijn om de technische en administratieve taken in verband met de conformiteitsbeoordelingsactiviteiten op passende wijze uit te voeren en heeft toegang tot alle vereiste apparatuur en faciliteiten.
7.
Het voor de uitvoering van de conformiteitsbeoordelingsactiviteiten verantwoordelijke personeel beschikt over:
a)
een gedegen technische en beroepsopleiding die alle conformiteitsbeoordelingsactiviteiten omvat waarvoor de conformiteitsbeoordelingsinstantie is aangemeld;
b)
toereikende kennis van de vereisten inzake de beoordelingen die het verricht en voldoende bevoegdheden om die beoordelingen uit te voeren;
c)
voldoende kennis van en inzicht in de essentiële cyberbeveiligingsvereisten van bijlage I, de toepasselijke geharmoniseerde normen en gemeenschappelijke specificaties, en de relevante bepalingen van harmonisatiewetgeving van de Unie en uitvoeringshandelingen;
d)
de bekwaamheid om certificaten, dossiers en rapporten op te stellen die aantonen dat de beoordelingen zijn verricht.
8.
De onpartijdigheid van de conformiteitsbeoordelingsinstanties, hun hoogste leidinggevenden en het beoordelingspersoneel wordt gewaarborgd.
De beloning van de hoogste leidinggevenden en het beoordelingspersoneel van een conformiteitsbeoordelingsinstantie hangt niet af van het aantal uitgevoerde beoordelingen of van de resultaten daarvan.
9.
Conformiteitsbeoordelingsinstanties sluiten een aansprakelijkheidsverzekering af, tenzij de wettelijke aansprakelijkheid op basis van het nationale recht door hun lidstaat wordt gedekt of de lidstaat zelf rechtstreeks verantwoordelijk is voor de conformiteitsbeoordeling.
```

### eu-cyber-resilience-act-2024-2847 p-12d3fe6a46ba66ba8254a970 (context by lk-b39f1a7d-e8d2-4c71-9a3b-f1e7a9c20001)

```text
10.
Het personeel van een conformiteitsbeoordelingsinstantie is gebonden aan het beroepsgeheim ten aanzien van alle informatie waarvan het kennisneemt bij de uitoefening van haar taken uit hoofde van bijlage VIII of van een bepaling van nationaal recht die daaraan uitvoering geven, behalve ten opzichte van de markttoezichtautoriteiten van de lidstaat waar de activiteiten plaatsvinden. De eigendomsrechten worden beschermd. De conformiteitsbeoordelingsinstantie beschikt over gedocumenteerde procedures om de naleving van dit lid te waarborgen.
11.
Conformiteitsbeoordelingsinstanties nemen deel aan, of zorgen ervoor dat hun beoordelingspersoneel op de hoogte is van, de desbetreffende normalisatieactiviteiten en de activiteiten van de coördinatiegroep van aangemelde instanties die is opgericht uit hoofde van artikel 51, en hanteren de door die groep genomen administratieve beslissingen en geproduceerde documenten als algemene richtsnoeren.
12.
Conformiteitsbeoordelingsinstanties handelen overeenkomstig een reeks consistente, billijke, evenredige en redelijke voorwaarden, waarbij voorkomen wordt de marktdeelnemers onnodig te belasten, en met name rekening wordt gehouden met de belangen van micro-ondernemingen en kleine en middelgrote ondernemingen met betrekking tot vergoedingen.
```

### eu-cyber-resilience-act-2024-2847 p-9b6c83734bdd3f5fbca982dd (context by lk-bc71f0a2-a37b-4ce2-9d81-b6c21f3a0001, lk-f6d2a319-a37b-4ce2-9d81-b6c21f3a0002, lk-f8c1d3a7-e8d2-4c71-9a3b-f1e7a9c20005)

```text
de procedurele specificaties, met inbegrip van normen, die zullen worden toegepast en, indien de relevante geharmoniseerde normen of technische specificaties niet volledig zullen worden toegepast, de middelen die zullen worden gebruikt om ervoor te zorgen dat aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I die op de fabrikant van toepassing zijn, wordt voldaan;
d)
de controle op het ontwerp en de ontwikkeling, alsook verificatietechnieken, processen en systematische maatregelen voor ontwerp en ontwikkeling die zullen worden gebruikt bij het ontwerpen en ontwikkelen van de producten met digitale elementen in de betrokken productcategorie;
e)
de bijbehorende productie-, kwaliteitscontrole- en kwaliteitsborgingstechnieken, -processen en systematische maatregelen die zullen worden gebruikt;
f)
de onderzoeken en tests die voor, tijdens en na de productie zullen worden verricht, en de frequentie daarvan;
g)
de kwaliteitsdossiers, zoals inspectieverslagen, test- en kalibratiegegevens en rapporten betreffende de kwalificaties van het betrokken personeel;
h)
de middelen om het bereiken van de vereiste ontwerp- en productkwaliteit en de doeltreffende werking van het kwaliteitssysteem te monitoren.
3.3.
De aangemelde instantie beoordeelt het kwaliteitssysteem om te controleren of het aan de in punt 3.2 bedoelde vereisten voldoet.
Zij veronderstelt dat aan die vereisten wordt voldaan voor elementen van het kwaliteitssysteem die voldoen aan de desbetreffende specificaties van de nationale norm ter uitvoering van de desbetreffende geharmoniseerde norm of technische specificatie.
Het auditteam heeft ervaring met kwaliteitsmanagementsystemen. Bovendien heeft ten minste één lid van het team ervaring met beoordelingen in het betrokken productgebied en de betrokken producttechnologie en is op de hoogte van de toepasselijke vereisten van deze verordening. De audit omvat een beoordelingsbezoek aan de bedrijfsruimten van de fabrikant, indien dergelijke bedrijfsruimten bestaan. Het auditteam evalueert de in punt 3.1, b), bedoelde technische documentatie om te controleren of de fabrikant zich bewust is van de toepasselijke vereisten van deze verordening en in staat is het vereiste onderzoek te verrichten om te waarborgen dat het product met digitale elementen aan die vereisten voldoet.
De fabrikant of de gemachtigde vertegenwoordiger van de fabrikant wordt van de beslissing in kennis gesteld.
In die kennisgeving moeten de conclusies van de audit worden opgenomen, evenals de met redenen omklede beoordelingsbeslissing.
3.4.
De fabrikant verbindt zich ertoe de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem na te komen en ervoor te zorgen dat het systeem passend en doeltreffend blijft.
3.5.
```

### eu-cyber-resilience-act-2024-2847 p-1f46e27a2726ec6eec3d56d5 (cited by lk-bc71f0a2-a37b-4ce2-9d81-b6c21f3a0001, lk-f6d2a319-a37b-4ce2-9d81-b6c21f3a0002)

```text
De fabrikant brengt de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte van elke voorgenomen wijziging van het kwaliteitssysteem.
De aangemelde instantie evalueert de voorgestelde wijzigingen en beslist of het gewijzigde kwaliteitssysteem blijft voldoen aan de in punt 3.2 bedoelde vereisten dan wel of een nieuwe beoordeling noodzakelijk is.
Zij stelt de fabrikant van haar besluit in kennis. In die kennisgeving moeten de conclusies van het onderzoek worden opgenomen, evenals de met redenen omklede beoordelingsbeslissing.
4. Toezicht onder de verantwoordelijkheid van de aangemelde instantie
4.1.
Het toezicht heeft tot doel te controleren of de fabrikant naar behoren voldoet aan de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem.
4.2.
De fabrikant verleent de aangemelde instantie voor beoordelingsdoeleinden toegang tot de ontwerp-, ontwikkelings-, productie-, inspectie-, test- en opslaglocaties en verstrekt haar alle nodige informatie, met name:
a)
de documentatie over het kwaliteitssysteem;
b)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op het ontwerp, zoals resultaten van analyses, berekeningen en tests;
c)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op de vervaardiging, zoals inspectieverslagen, test- en kalibratiegegevens en rapporten betreffende de kwalificaties van het betrokken personeel.
4.3.
De aangemelde instantie verricht periodieke audits om te controleren of de fabrikant het kwaliteitssysteem onderhoudt en toepast en verstrekt de fabrikant een auditverslag.
5. Conformiteitsmarkering en conformiteitsverklaring
5.1.
De fabrikant brengt de CE-markering en, onder de verantwoordelijkheid van de in punt 3.1 bedoelde aangemelde instantie, het identificatienummer van die instantie aan op elk afzonderlijk product met digitale elementen dat aan de vereisten van deel I van bijlage I voldoet.
5.2.
```

### eu-cyber-resilience-act-2024-2847 p-7fceb1a0740aa96791f9d741 (context by lk-bc71f0a2-a37b-4ce2-9d81-b6c21f3a0001, lk-f6d2a319-a37b-4ce2-9d81-b6c21f3a0002)

```text
De fabrikant stelt voor elk productmodel een schriftelijke conformiteitsverklaring op en houdt die verklaring tot tien jaar na het in de handel brengen van het product met digitale elementen of gedurende de ondersteuningsperiode, indien die langer is, ter beschikking van de nationale autoriteiten. In de conformiteitsverklaring wordt het productmodel geïdentificeerd waarvoor de verklaring is opgesteld.
Een kopie van de conformiteitsverklaring wordt op verzoek aan de relevante autoriteiten verstrekt.
6. De fabrikant houdt gedurende een periode van ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode, indien die langer is, het volgende ter beschikking van de nationale autoriteiten:
a)
de in punt 3.1 bedoelde technische documentatie;
b)
de in punt 3.1 bedoelde documentatie over het kwaliteitssysteem;
c)
de in punt 3.5 bedoelde wijzigingen zoals die zijn goedgekeurd;
d)
de in de punten 3.5 en 4.3 bedoelde beslissingen en verslagen van de aangemelde instantie.
7. Elke aangemelde instantie brengt haar aanmeldende autoriteiten op de hoogte van de door haar verstrekte of ingetrokken goedkeuringen van kwaliteitssystemen en verstrekt haar aanmeldende autoriteiten op gezette tijden of op verzoek een lijst van geweigerde, geschorste of anderszins beperkte goedkeuringen voor kwaliteitssystemen.
Elke aangemelde instantie brengt de andere aangemelde instanties op de hoogte van de door haar geweigerde, geschorste of ingetrokken goedkeuringen voor kwaliteitssystemen alsook, op verzoek, van de door haar verleende goedkeuringen voor kwaliteitssystemen.
8. Gemachtigde vertegenwoordiger
De in de punten 3.1, 3.5, 5 en 6 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde vertegenwoordiger van de fabrikant, op voorwaarde dat de relevante verplichtingen in het mandaat gespecificeerd zijn.
Met betrekking tot deze verordening werd een verklaring afgelegd; die verklaring kan geraadpleegd worden in PB C, 2024/6786, 20.11.2024 en via de volgende link: ELI: http://data.europa.eu/eli/C/2024/6786/oj.
( ) Richtlijn 2014/90/EU van het Europees Parlement en de Raad van 23 juli 2014 inzake uitrusting van zeeschepen en tot intrekking van Richtlijn 96/98/EG van de Raad (PB L 257 van 28.8.2014, blz. 146).
( ) Richtlijn (EU) 2016/943 van het Europees Parlement en de Raad van 8 juni 2016 betreffende de bescherming van niet-openbaar gemaakte knowhow en bedrijfsinformatie (bedrijfsgeheimen) tegen het onrechtmatig verkrijgen, gebruiken en openbaar maken daarvan (PB L 157 van 15.6.2016, blz. 1).
( *1 ) Verordening (EU) 2024/2847 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende horizontale cyberbeveiligingsvereisten voor producten met digitale elementen en tot wijziging van Verordeningen (EU) nr. 168/2013 en (EU) 2019/1020 en Richtlijn (EU) 2020/1828 (Verordening cyberweerbaarheid) (PB L, 2024/2847, 20.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2847/oj)”.
( *2 ) Verordening (EU) 2024/2847 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende horizontale cyberbeveiligingsvereisten voor producten met digitale elementen en tot wijziging van Verordeningen (EU) nr. 168/2013 en (EU) 2019/1020 en Richtlijn (EU) 2020/1828 (Verordening cyberweerbaarheid) (PB L, 2024/2847, 20.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2847/oj).”
```

### eu-cyber-resilience-act-2024-2847 p-ba1646247e866b97c7381d0d (context by lk-c2b9e1a7-a71c-4bd3-9e82-c8d2a7f10009)

```text
Artikel 69
Overgangsbepalingen
1.
Certificaten van EU-typeonderzoek en goedkeuringsbesluiten die zijn afgegeven met betrekking tot cyberbeveiligingsvereisten voor onder andere harmonisatiewetgeving van de Unie dan deze verordening vallende producten met digitale elementen, blijven geldig tot en met 11 juni 2028, tenzij zij vóór die datum vervallen, of tenzij anders bepaald in dergelijke andere harmonisatiewetgeving van de Unie, in welk geval zij geldig blijven als bedoeld in die wetgeving.
2.
Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd.
3.
In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht.
```

### eu-cyber-resilience-act-2024-2847 p-3b488b4dd223d28584ceeb1e (cited by lk-c2b9e1a7-a71c-4bd3-9e82-c8d2a7f10009)

```text
Artikel 70
Evaluatie en toetsing
1.
Uiterlijk op 11 december 2030 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Die verslagen worden openbaar gemaakt.
2.
Uiterlijk op 11 september 2028 dient de Commissie, na raadpleging van Enisa en het CSIRT-netwerk, bij het Europees Parlement en de Raad een verslag in met een beoordeling van de doeltreffendheid van het in artikel 16 bedoelde centrale meldingsplatform en van het effect van de toepassing van de in artikel 16, lid 2, bedoelde cyberbeveiligingsgerelateerde redenen door de als coördinatoren aangewezen CSIRT’s op de doeltreffendheid van het centrale meldingsplatform wat de tijdige verspreiding van ontvangen meldingen naar andere relevante CSIRT’s betreft.
```

### eu-cyber-resilience-act-2024-2847 p-3ea3848bfd46c583fe14ae28 (context by lk-c2b9e1a7-a71c-4bd3-9e82-c8d2a7f10009)

```text
Artikel 71
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2.
Deze verordening is van toepassing met ingang van 11 december 2027.
```

### eu-cyber-resilience-act-2024-2847 p-07abeb13e4cb95d78b2ce8ca (context by lk-c71e8a4b-e8d2-4c71-9a3b-f1e7a9c20002)

```text
Artikel 41
Dochterondernemingen van en uitbesteding door aangemelde instanties
1.
Wanneer een aangemelde instantie specifieke taken in verband met de conformiteitsbeoordeling uitbesteedt of door een dochteronderneming laat uitvoeren, waarborgt zij dat de onderaannemer of dochteronderneming aan de vereisten van artikel 39 voldoet, en brengt zij de aanmeldende autoriteit daarvan op de hoogte.
2.
Aangemelde instanties nemen de volledige verantwoordelijkheid op zich voor de taken die worden verricht door onderaannemers of dochterondernemingen, ongeacht waar zij gevestigd zijn.
3.
Activiteiten mogen uitsluitend met instemming van de fabrikant worden uitbesteed of door een dochteronderneming worden uitgevoerd.
4.
Aangemelde instanties houden de relevante documenten over de beoordeling van de kwalificaties van de onderaannemer of de dochteronderneming en over de door de onderaannemer of dochteronderneming krachtens deze verordening uitgevoerde werkzaamheden ter beschikking van de aanmeldende autoriteit.
```

### eu-cyber-resilience-act-2024-2847 p-22d6d27f7da223a7098e26e8 (cited by lk-c71e8a4b-e8d2-4c71-9a3b-f1e7a9c20002)

```text
Artikel 42
Verzoek om aanmelding
1.
Een conformiteitsbeoordelingsinstantie dient een verzoek om aanmelding in bij de aanmeldende autoriteit van de lidstaat waar zij is gevestigd.
2.
Het verzoek gaat vergezeld van een beschrijving van de conformiteitsbeoordelingsactiviteiten, de conformiteitsbeoordelingsprocedure(s) en het product of de producten met digitale elementen waarvoor de instantie verklaart bekwaam te zijn, alsook, in voorkomend geval, van een accreditatiecertificaat dat is afgegeven door een nationale accreditatie-instantie, waarin wordt verklaard dat de conformiteitsbeoordelingsinstantie voldoet aan de vereisten van artikel 39.
3.
Wanneer de betrokken conformiteitsbeoordelingsinstantie geen accreditatiecertificaat kan overleggen, verschaft zij de aanmeldende autoriteit alle bewijsstukken die nodig zijn om haar conformiteit met de vereisten van artikel 39 te verifiëren en te erkennen en die geregeld te monitoren.
```

### eu-cyber-resilience-act-2024-2847 p-a36abb8c0ace6dfea98a2293 (context by lk-c71e8a4b-e8d2-4c71-9a3b-f1e7a9c20002)

```text
Artikel 43
Aanmeldingsprocedure
1.
Aanmeldende autoriteiten melden uitsluitend conformiteitsbeoordelingsinstanties aan die aan de vereisten van artikel 39 hebben voldaan.
2.
De aanmeldende autoriteit verricht de aanmelding bij de Commissie en de andere lidstaten door middel van het door de Commissie ontwikkelde en beheerde informatiesysteem (New Approach Notified and Designated Organisations).
3.
Bij de aanmelding worden de conformiteitsbeoordelingsactiviteiten, de conformiteitsbeoordelingsmodule(s), het product of de producten met digitale elementen en het relevante bekwaamheidsattest uitvoerig beschreven.
4.
Wanneer een aanmelding niet gebaseerd is op een accreditatiecertificaat als bedoeld in artikel 42, lid 2, verschaft de aanmeldende autoriteit de Commissie en de andere lidstaten de bewijsstukken waaruit de bekwaamheid van de conformiteitsbeoordelingsinstantie blijkt, evenals de regeling die waarborgt dat de instantie regelmatig wordt gemonitord en zal blijven voldoen aan de vereisten van artikel 39.
5.
De betrokken instantie mag de activiteiten van een aangemelde instantie alleen verrichten als de Commissie of de andere lidstaten geen bezwaren hebben ingediend binnen twee weken na een aanmelding indien een accreditatiecertificaat wordt gebruikt of binnen twee maanden na een aanmelding indien geen accreditatiecertificaat wordt gebruikt.
Alleen een dergelijke instantie wordt voor de toepassing van deze verordening als aangemelde instantie beschouwd.
6.
Aan de Commissie en aan de andere lidstaten wordt melding gedaan van alle relevante latere wijzigingen in de aanmelding.
```

### eu-cyber-resilience-act-2024-2847 p-c8c6a2a7b7f4ca0d2a5813e5 (context by lk-c9d2e7a1-c7b1-48d3-9a2e-b7c1d9a30003)

```text
Artikel 11
Algemene productveiligheid
In afwijking van artikel 2, lid 1, derde alinea, punt b), van Verordening (EU) 2023/988 zijn hoofdstuk III, punt 1, de hoofdstukken V en VII, en de hoofdstukken IX, X en XI van die verordening van toepassing op producten met digitale elementen met betrekking tot aspecten en risico’s of risicocategorieën die niet onder deze verordening vallen indien voor die producten geen specifieke veiligheidsvereisten gelden die zijn vastgesteld in andere “harmonisatiewetgeving van de Unie” zoals gedefinieerd in artikel 3, punt 27, van Verordening (EU) 2023/988.
```

### eu-cyber-resilience-act-2024-2847 p-548a313d2e8b270ceb546eb7 (cited by lk-c9d2e7a1-c7b1-48d3-9a2e-b7c1d9a30003)

```text
Artikel 12
AI-systemen met een hoog risico
1.
Onverminderd de in artikel 15 van Verordening (EU) 2024/1689 vastgestelde vereisten inzake nauwkeurigheid en robuustheid worden producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die op grond van artikel 6 van die verordening als AI-systemen met een hoog risico worden aangemerkt, geacht in overeenstemming te zijn met de in artikel 15 van die verordening vastgestelde cyberbeveiligingsvereisten indien:
a)
die producten voldoen aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I;
b)
de door de fabrikant ingestelde processen voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I, en
c)
in de krachtens deze verordening afgegeven EU-conformiteitsverklaring wordt aangetoond dat het krachtens artikel 15 van Verordening (EU) 2024/1689 vereiste niveau van bescherming van de cyberbeveiliging wordt bereikt.
2.
Op de in lid 1 van dit artikel bedoelde producten met digitale elementen en cyberbeveiligingsvereisten is de relevante conformiteitsbeoordelingsprocedure als voorgeschreven in artikel 43 van Verordening (EU) 2024/1689 van toepassing. Ten behoeve van die beoordeling zijn aangemelde instanties die uit hoofde van Verordening (EU) 2024/1689 bevoegd zijn om de conformiteit van de AI-systemen met een hoog risico te controleren, ook bevoegd om de conformiteit van AI-systemen met een hoog risico die binnen het toepassingsgebied van deze verordening vallen met de vereisten van bijlage I bij deze verordening te controleren, mits de naleving door die aangemelde instanties van de vereisten van artikel 39 van deze verordening in het kader van de aanmeldingsprocedure uit hoofde van Verordening (EU) 2024/1689 is beoordeeld.
3.
In afwijking van lid 2 van dit artikel zijn belangrijke producten met digitale elementen die zijn opgenomen in bijlage III bij deze verordening, die worden onderworpen aan de in artikel 32, lid 2, punten a) en b), en lid 3, van deze verordening bedoelde conformiteitsbeoordelingsprocedures en kritieke producten met digitale elementen die zijn opgenomen in bijlage IV bij deze verordening waarvoor een Europees cyberbeveiligingscertificaat op grond van artikel 8, lid 1, van deze verordening moet worden verkregen, of, bij gebreke daarvan, die worden onderworpen aan de in artikel 32, lid 3, van deze verordening bedoelde conformiteitsbeoordelingsprocedures, en die ook worden aangemerkt als AI-systemen met een hoog risico op grond van artikel 6 van Verordening (EU) 2024/1689, en waarop de in bijlage VI bij Verordening (EU) 2024/1689 bedoelde conformiteitsbeoordelingsprocedure op basis van interne controle van toepassing is, onderworpen aan de conformiteitsbeoordelingsprocedures waarin deze verordening voorziet voor zover het de essentiële cyberbeveiligingsvereisten van deze verordening betreft.
4.
Fabrikanten van in lid 1 van dit artikel bedoelde producten met digitale elementen kunnen deelnemen aan de in artikel 57 van Verordening (EU) 2024/1689 bedoelde AI-testomgeving voor regelgeving.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS EN BEPALINGEN IN VERBAND MET VRIJE EN OPENSOURCESOFTware
```

### eu-cyber-resilience-act-2024-2847 p-25fc9ee2be5eec6d93d7b4b7 (context by lk-c9d2e7a1-c7b1-48d3-9a2e-b7c1d9a30003; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 13
Verplichtingen van fabrikanten
1.
Wanneer fabrikanten een product met digitale elementen in de handel brengen, zorgen zij ervoor dat dat product is ontworpen, ontwikkeld en geproduceerd overeenkomstig de essentiële cyberbeveiligingsvereisten van deel I van bijlage I.
2.
Met het oog op de naleving van de in lid 1 vastgestelde verplichting beoordelen fabrikanten de cyberbeveiligingsrisico’s die verbonden zijn aan een product met digitale elementen, en houden zij rekening met het resultaat van die beoordeling tijdens de plannings-, ontwerp-, ontwikkelings-, productie-, leverings- en onderhoudsfase van het product met digitale elementen, teneinde de cyberbeveiligingsrisico’s tot een minimum te beperken, incidenten te voorkomen en de gevolgen daarvan tot een minimum te beperken, onder meer met betrekking tot de gezondheid en veiligheid van gebruikers.
3.
De beoordeling van de cyberbeveiligingsrisico’s wordt gedocumenteerd en zo nodig bijgewerkt tijdens een overeenkomstig lid 8 van dit artikel vast te stellen ondersteuningsperiode. Die beoordeling van de cyberbeveiligingsrisico’s omvat ten minste een analyse van cyberbeveiligingsrisico’s op basis van het beoogde doel en het redelijkerwijs voorzienbaar gebruik, alsook de voorwaarden van het gebruik, van het product met digitale elementen, zoals de operationele omgeving of de te beschermen activa, waarbij rekening wordt gehouden met de verwachte gebruiksduur van het product. In de beoordeling van de cyberbeveiligingsrisico’s wordt vermeld of, en zo ja op welke wijze, de beveiligingsvereisten van deel I, punt 2, van bijlage I, van toepassing zijn op het desbetreffende product met digitale elementen en op welke wijze die vereisten worden uitgevoerd op basis van de beoordeling van de cyberbeveiligingsrisico’s. Daarin wordt ook aangegeven hoe de fabrikant deel I, punt 1, van bijlage I, en de in deel II van bijlage I, vastgestelde vereisten inzake de respons op kwetsbaarheden toepast.
4.
Wanneer de fabrikant een product met digitale elementen in de handel brengt, neemt hij een beoordeling van de in lid 3 van dit artikel bedoelde cyberbeveiligingsrisico’s op in de technische documentatie als vereist op grond van artikel 31 en bijlage VII. Voor producten met digitale elementen als bedoeld in artikel 12, die ook onder andere rechtshandelingen van de Unie vallen, kan de beoordeling van de cyberbeveiligingsrisico’s deel uitmaken van de risicobeoordeling die op grond van die respectieve rechtshandelingen van de Unie vereist is. Indien bepaalde essentiële cyberbeveiligingsvereisten niet van toepassing zijn op het product met digitale elementen, neemt de fabrikant in die technische documentatie daarvoor een duidelijke motivering op.
5.
Met het oog op de naleving van lid 1 betrachten fabrikanten de passende zorgvuldigheid bij de integratie van van derden afkomstige componenten in producten met digitale elementen, zodat die componenten de cyberbeveiliging van het product met digitale elementen niet in gevaar brengen, ook bij integratie van componenten van vrije en opensourcesoftware die niet in het kader van een handelsactiviteit op de markt worden aangeboden.
6.
Bij de vaststelling van een kwetsbaarheid in een component, met inbegrip van een opensourcecomponent, die in het product met digitale elementen is geïntegreerd, melden fabrikanten de kwetsbaarheid aan de persoon of entiteit die de component vervaardigt of onderhoudt, en pakken onverwijld de kwetsbaarheid aan en verhelpen die in overeenstemming met de vereisten inzake de respons op kwetsbaarheden van deel II van bijlage I. Wanneer fabrikanten een wijziging van software of hardware hebben ontwikkeld om de kwetsbaarheid van die component aan te pakken, delen zij de desbetreffende code of documentatie met de persoon of entiteit die de component vervaardigt of onderhoudt, indien passend in een machineleesbaar formaat.
7.
De fabrikanten documenteren systematisch, op een wijze die in verhouding staat tot de aard en de cyberbeveiligingsrisico’s, relevante cyberbeveiligingsaspecten met betrekking tot de producten met digitale elementen, met inbegrip van kwetsbaarheden waarvan zij kennisnemen en alle relevante informatie die door derden wordt verstrekt, en werken, indien van toepassing, de beoordeling van de cyberbeveiligingsrisico’s van de producten bij.
8.
Fabrikanten zorgen ervoor, wanneer zij een product met digitale elementen in de handel brengen en gedurende de ondersteuningsperiode, dat de kwetsbaarheden van dat product, met inbegrip van de componenten daarvan, doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt.
Fabrikanten bepalen de ondersteuningsperiode op zodanige wijze dat die de verwachte gebruiksduur van het product weerspiegelt, waarbij met name rekening wordt gehouden met redelijke verwachtingen van de gebruikers, de aard van het product, met inbegrip van het beoogde doel van het product, en het relevante Unierecht dat de levensduur van producten met digitale elementen bepaalt. Bij het bepalen van de ondersteuningsperiode kunnen fabrikanten ook rekening houden met de ondersteuningsperioden voor producten met digitale elementen met een soortgelijke functionaliteit die door andere fabrikanten in de handel worden gebracht, de beschikbaarheid van de operationele omgeving, de ondersteuningsperioden voor geïntegreerde componenten die kernfuncties leveren en afkomstig zijn van derden, alsook relevante richtsnoeren van de op grond van artikel 52, lid 15, opgerichte speciale administratievesamenwerkingsgroep (ADCO) en de Commissie. De aangelegenheden waarmee rekening moet worden gehouden om de ondersteuningsperiode te bepalen, worden op zodanige wijze in aanmerking genomen dat de evenredigheid wordt gewaarborgd.
Onverminderd de tweede alinea bedraagt de ondersteuningsperiode ten minste vijf jaar. Wanneer het product met digitale elementen naar verwachting minder dan vijf jaar in gebruik zal zijn, stemt de ondersteuningsper
[... 43 more characters]
```

### eu-cyber-resilience-act-2024-2847 p-53564e55618acf4aa73ab60f (context by lk-d1b4e8c2-c7b1-48d3-9a2e-b7c1d9a30001)

```text
Artikel 7
Belangrijke producten met digitale elementen
1.
Producten met digitale elementen met de belangrijkste functionaliteit van een categorie als vermeld in bijlage III worden geacht belangrijke producten met digitale elementen te zijn en worden onderworpen aan de in artikel 32, leden 2 en 3, bedoelde conformiteitsbeoordelingsprocedures. De integratie van een product met digitale elementen met de belangrijkste functionaliteit van een categorie als vermeld in bijlage III betekent op zich niet dat het product waarin het wordt geïntegreerd, wordt onderworpen aan de in artikel 32, leden 2 en 3, bedoelde conformiteitsbeoordelingsprocedures.
2.
De in lid 1 van dit artikel bedoelde categorieën producten met digitale elementen, onderverdeeld in de klassen I en II als vermeld in bijlage III, voldoen aan ten minste een van de volgende criteria:
a)
het product met digitale elementen vervult voornamelijk functies die van kritiek belang zijn voor de cyberbeveiliging van andere producten, netwerken of diensten, waaronder het beveiligen van authenticatie en toegang, het voorkomen en opsporen van binnendringing, endpointbeveiliging of netwerkbeveiliging;
b)
het product met digitale elementen vervult een functie die een aanzienlijk risico op nadelige effecten inhoudt wat betreft de intensiteit ervan en het vermogen ervan om een groot aantal andere producten of de gezondheid, beveiliging of veiligheid van gebruikers ervan te verstoren, te controleren of te beschadigen door directe manipulatie, zoals een centrale systeemfunctie, waaronder netwerkbeheer, configuratiecontrole, virtualisering of verwerking van persoonsgegevens.
3.
De Commissie is bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen vast te stellen om bijlage III te wijzigen door in de lijst een nieuwe categorie op te nemen binnen elke klasse van de categorieën producten met digitale elementen en de definitie daarvan te specificeren, een categorie producten van de ene naar de andere klasse over te hevelen of een bestaande categorie van die lijst te schrappen. Bij de beoordeling van de noodzaak om de lijst in bijlage III te wijzigen, houdt de Commissie rekening met de cyberbeveiligingsgerelateerde functionaliteiten of de functie en het niveau van het cyberbeveiligingsrisico dat de producten met digitale elementen inhouden overeenkomstig de in lid 2 van dit artikel bedoelde criteria.
De in de eerste alinea van dit lid bedoelde gedelegeerde handelingen voorzien zo nodig in een minimale overgangsperiode van twaalf maanden, met name wanneer een nieuwe categorie belangrijke producten met digitale elementen wordt toegevoegd aan klasse I of II of wordt overgeheveld van klasse I naar klasse II als vermeld in bijlage III, voordat de desbetreffende conformiteitsbeoordelingsprocedures als bedoeld in artikel 32, leden 2 en 3, van toepassing worden, tenzij een kortere overgangsperiode om dwingende redenen van urgentie gerechtvaardigd is.
4.
Uiterlijk op 11 december 2025 stelt de Commissie een uitvoeringshandeling vast met de technische beschrijving van de categorieën producten met digitale elementen van de klassen I en II als vermeld in bijlage III en de technische beschrijving van de categorieën producten met digitale elementen als vermeld in bijlage IV. Die uitvoeringshandeling wordt volgens de in artikel 62, lid 2, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-cyber-resilience-act-2024-2847 p-2dc03ba5e5ffec6f81844187 (cited by lk-d1b4e8c2-c7b1-48d3-9a2e-b7c1d9a30001)

```text
Artikel 8
Kritieke producten met digitale elementen
1.
De Commissie is bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen ter aanvulling van deze verordening vast te stellen om te bepalen voor welke producten met digitale elementen met de belangrijkste functionaliteit van een productcategorie die is vermeld in bijlage IV bij deze verordening een Europees cyberbeveiligingscertificaat op ten minste het zekerheidsniveau “substantieel” in het kader van een op grond van Verordening (EU) 2019/881 vastgestelde Europese cyberbeveiligingscertificeringsregeling moet worden verkregen om de conformiteit met de essentiële cyberbeveiligingsvereisten van bijlage I bij deze verordening of delen daarvan aan te tonen, mits er op grond van Verordening (EU) 2019/881 een Europese cyberbeveiligingscertificeringsregeling voor die categorieën producten met digitale elementen is vastgesteld en beschikbaar is voor de fabrikanten. In die gedelegeerde handelingen wordt het vereiste zekerheidsniveau gespecificeerd, dat in verhouding staat tot het niveau van het cyberbeveiligingsrisico dat aan de producten met digitale elementen verbonden is en rekening houdt met het beoogde doel ervan, met inbegrip van de kritieke afhankelijkheid van in artikel 3, lid 1, van Richtlijn (EU) 2022/2555 bedoelde essentiële entiteiten ten aanzien van dergelijke producten.
Alvorens dergelijke gedelegeerde handelingen vast te stellen, verricht de Commissie een beoordeling van het potentiële markteffect van de beoogde maatregelen en raadpleegt zij relevante belanghebbenden, waaronder de uit hoofde van Verordening (EU) 2019/881 opgerichte Europese Groep voor cyberbeveiligingscertificering. Bij de beoordeling wordt rekening gehouden met de mate waarin de lidstaten gereed zijn en over de capaciteit beschikken om de desbetreffende Europese cyberbeveiligingscertificeringsregeling toe te passen. Indien er geen gedelegeerde handelingen als bedoeld in de eerste alinea van dit lid zijn vastgesteld, worden producten met digitale elementen met de belangrijkste functionaliteit van een productcategorie als vermeld in bijlage IV onderworpen aan de in artikel 32, lid 3, bedoelde conformiteitsbeoordelingsprocedures.
De in de eerste alinea bedoelde gedelegeerde handelingen voorzien in een minimale overgangsperiode van zes maanden, tenzij een kortere overgangsperiode om dwingende redenen van urgentie gerechtvaardigd is.
2.
De Commissie is bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen vast te stellen om bijlage IV te wijzigen door categorieën producten met digitale elementen toe te voegen of te schrappen. Bij het bepalen van dergelijke categorieën kritieke producten met digitale elementen en het vereiste zekerheidsniveau, overeenkomstig lid 1 van dit artikel, houdt de Commissie rekening met de in artikel 7, lid 2, bedoelde criteria en zorgt ze ervoor dat de categorieën producten met digitale elementen ten minste aan een van de volgende criteria voldoen:
a)
er is een kritieke afhankelijkheid van in artikel 3, lid 1, van Richtlijn (EU) 2022/2555 bedoelde essentiële entiteiten ten aanzien van de categorie producten met digitale elementen;
b)
incidenten en uitgebuite kwetsbaarheden met betrekking tot de categorie producten met digitale elementen zouden tot ernstige verstoringen van kritieke toeleveringsketens in de hele interne markt kunnen leiden.
Alvorens dergelijke gedelegeerde handelingen vast te stellen, verricht de Commissie een beoordeling van het type als bedoeld in lid 1.
De in de eerste alinea bedoelde gedelegeerde handelingen voorzien in een minimale overgangsperiode van zes maanden, tenzij een kortere overgangsperiode om dwingende redenen van urgentie gerechtvaardigd is.
```

### eu-cyber-resilience-act-2024-2847 p-2ce5951e53591bfc506c015a (context by lk-d1b4e8c2-c7b1-48d3-9a2e-b7c1d9a30001)

```text
Artikel 9
Raadpleging van belanghebbenden
1.
Bij de voorbereiding van maatregelen ter uitvoering van deze verordening raadpleegt de Commissie relevante belanghebbenden, zoals relevante autoriteiten van de lidstaten, ondernemingen uit de particuliere sector, met inbegrip van micro-ondernemingen en kleine en middelgrote ondernemingen, de opensourcesoftwaregemeenschap, consumentenorganisaties, de academische wereld en relevante agentschappen en organen van de Unie, alsook op het niveau van de Unie opgerichte deskundigengroepen, en houdt zij rekening met hun standpunten. In het bijzonder raadpleegt de Commissie, waar passend, die belanghebbenden op gestructureerde wijze en vraagt zij hun mening wanneer zij:
a)
de in artikel 26 bedoelde richtsnoeren opstelt;
b)
overeenkomstig artikel 7, lid 4, de technische beschrijvingen van de productcategorieën in bijlage III opstelt, overeenkomstig artikel 7, lid 3, en artikel 8, lid 2, beoordeelt of mogelijke actualiseringen van de lijst van productcategorieën nodig zijn, of de in artikel 8, lid 1, bedoelde beoordeling van het potentiële markteffect verricht, onverminderd artikel 61;
c)
voorbereidende werkzaamheden voor de evaluatie en toetsing van deze verordening verricht.
2.
De Commissie organiseert regelmatig en ten minste eenmaal per jaar raadplegings- en informatiebijeenkomsten om de standpunten van de in lid 1 bedoelde belanghebbenden over de uitvoering van deze verordening te verzamelen.
```

### eu-cyber-resilience-act-2024-2847 p-ae81753b1dc892b0e30ee769 (context by lk-d9a1f2c8-e8d2-4c71-9a3b-f1e7a9c20003)

```text
Artikel 59
Gezamenlijke activiteiten van markttoezichtautoriteiten
1.
Markttoezichtautoriteiten kunnen met andere betrokken autoriteiten overeenkomen gezamenlijke activiteiten uit te voeren die gericht zijn op het waarborgen van cyberbeveiliging en de bescherming van consumenten met betrekking tot specifieke producten met digitale elementen die in de handel worden gebracht of op de markt worden aangeboden, met name producten met digitale elementen waarvan vaak wordt vastgesteld dat zij cyberbeveiligingsrisico’s inhouden.
2.
De Commissie of Enisa stelt gezamenlijke activiteiten inzake toezicht op de naleving van deze verordening voor, te verrichten door markttoezichtautoriteiten op basis van indicaties of informatie dat binnen het toepassingsgebied van deze verordening vallende producten met digitale elementen in verschillende lidstaten mogelijk niet in overeenstemming zijn met de vereisten van deze verordening.
3.
De markttoezichtautoriteiten en, in voorkomend geval, de Commissie zorgen ervoor dat de afspraak om gezamenlijke activiteiten uit te voeren niet leidt tot oneerlijke concurrentie tussen marktdeelnemers en geen negatieve gevolgen heeft voor de objectiviteit, onafhankelijkheid en onpartijdigheid van de partijen bij de overeenkomst.
4.
Een markttoezichtautoriteit kan gebruikmaken van alle informatie die zij heeft verkregen als gevolg van de gezamenlijke activiteiten in het kader van een door haar uitgevoerd onderzoek.
5.
De betrokken markttoezichtautoriteit en, in voorkomend geval, de Commissie stellen de afspraak over gezamenlijke activiteiten, met inbegrip van de namen van de betrokken partijen, ter beschikking van het publiek.
```

### eu-cyber-resilience-act-2024-2847 p-113b96859dd0143fa4935c38 (cited by lk-d9a1f2c8-e8d2-4c71-9a3b-f1e7a9c20003)

```text
Artikel 60
Bezemacties
1.
Markttoezichtautoriteiten voeren gelijktijdige gecoördineerde controleacties (bezemacties) uit voor bepaalde producten met digitale elementen of categorieën daarvan om de naleving van deze verordening te controleren of inbreuken op deze verordening op te sporen. Die bezemacties kunnen inspecties omvatten van producten met digitale elementen die onder een fictieve identiteit zijn verworven.
2.
Tenzij de betrokken markttoezichtautoriteiten anders overeenkomen, worden bezemacties gecoördineerd door de Commissie. De coördinator van de bezemactie maakt de geaggregeerde resultaten indien passend openbaar.
3.
Wanneer Enisa bij de uitvoering van zijn taken, onder meer op basis van de op grond van artikel 14, leden 1 en 3, ontvangen meldingen, categorieën producten met digitale elementen aanwijst waarvoor bezemacties kunnen worden georganiseerd, dient het een voorstel voor een bezemactie in bij de in lid 2 van dit artikel bedoelde coördinator ter overweging door de markttoezichtautoriteiten.
4.
Bij het uitvoeren van bezemacties kunnen de betrokken markttoezichtautoriteiten gebruikmaken van de in de artikelen 52 tot en met 58 bedoelde onderzoeksbevoegdheden en van alle andere bevoegdheden die hun bij het interne recht zijn verleend.
5.
Markttoezichtautoriteiten kunnen ambtenaren van de Commissie en andere begeleidende personen die door de Commissie zijn gemachtigd, uitnodigen om deel te nemen aan bezemacties.
HOOFDSTUK VI
BEVOEGDHEIDSDELEGATIE EN COMITÉPROCEDURE
```

### eu-cyber-resilience-act-2024-2847 p-5caee56be61d9e69a6e9ae0b (context by lk-d9a1f2c8-e8d2-4c71-9a3b-f1e7a9c20003)

```text
Artikel 61
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
2.
De in artikel 2, lid 5, tweede alinea, artikel 7, lid 3, artikel 8, leden 1 en 2, artikel 13, lid 8, vierde alinea, artikel 14, lid 9, artikel 25, artikel 27, lid 9, artikel 28, lid 5, en artikel 31, lid 5, bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een termijn van vijf jaar met ingang van 10 december 2024. De Commissie stelt uiterlijk negen maanden voor het einde van de termijn van vijf jaar een verslag op over de bevoegdheidsdelegatie. De bevoegdheidsdelegatie wordt stilzwijgend met termijnen van dezelfde duur verlengd, tenzij het Europees Parlement of de Raad zich uiterlijk drie maanden voor het einde van elke termijn tegen die verlenging verzet.
3.
Het Europees Parlement of de Raad kan de in artikel 2, lid 5, tweede alinea, artikel 7, lid 3, artikel 8, leden 1 en 2, artikel 13, lid 8, vierde alinea, artikel 14, lid 9, artikel 25, artikel 27, lid 9, artikel 28, lid 5, en artikel 31, lid 5, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel akkoord van 13 april 2016 over beter wetgeven.
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
6.
Een op grond van artikel 2, lid 5, tweede alinea, artikel 7, lid 3, artikel 8, lid 1 of 2, artikel 13, lid 8, vierde alinea, artikel 14, lid 9, artikel 25, artikel 27, lid 9, artikel 28, lid 5, of artikel 31, lid 5, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
```

### eu-cyber-resilience-act-2024-2847 p-513dc82e2ef930f3c6265a15 (context by lk-e9d7b1c2-a71c-4bd3-9e82-c8d2a7f1000a)

```text
f)
indien het product met digitale elementen bestemd is om te worden geïntegreerd in andere producten met digitale elementen, de informatie die de integrator nodig heeft om te voldoen aan de essentiële cyberbeveiligingsvereisten van bijlage I en de documentatievereisten van bijlage VII.
9.
indien de fabrikant besluit de softwarestuklijst ter beschikking te stellen van de gebruiker, informatie over waar de softwarestuklijst kan worden geraadpleegd.
BIJLAGE III
BELANGRIJKE PRODUCTEN MET DIGITALE ELEMENTEN
Klasse I
1. software en hardware voor identiteitsbeheersystemen en voor het beheer van geprivilegieerde toegang, met inbegrip van lezers voor authenticatie en toegangscontrole, waaronder biometrische lezers
2. op zichzelf staande en ingebedde browsers
3. wachtwoordbeheer
4. software die kwaadaardige software opzoekt, verwijdert of in quarantaine plaatst
5. producten met digitale elementen met de functie van virtueel particulier netwerk (VPN)
6. netwerkbeheersystemen
7. Security information and event management-systemen (SIEM) (beveiligingsinformatie en evenementenbeheer)
8. bootmanagement
9. publiekesleutelinfrastructuur en software voor de afgifte van digitale certificaten
10. fysieke en virtuele netwerkinterfaces
11. besturingssystemen
12. routers, modems bestemd voor verbinding met het internet, en netwerkswitches
13. microprocessoren met beveiligingsgerelateerde functies
```

### eu-cyber-resilience-act-2024-2847 p-b5d1a20ad356a35355a335ac (cited by lk-e9d7b1c2-a71c-4bd3-9e82-c8d2a7f1000a)

```text
14. microcontrollers met beveiligingsgerelateerde functies
15. toepassingsspecifieke geïntegreerde schakelingen (ASIC) en veld-programmeerbare gatearrays (FPGA) met beveiligingsgerelateerde functies
16. virtuele assistenten voor slimme huizen voor algemene doeleinden
17. producten voor slimme huizen met beveiligingsfuncties, met inbegrip van slimme deursloten, beveiligingscamera’s, babymonitoringsystemen en alarmsystemen
18. met het internet verbonden speelgoed dat onder Richtlijn 2009/48/EG van het Europees Parlement en de Raad ( 4 ) valt en sociale interactieve functies (bv. spreken of filmen) of locatietraceringsfuncties heeft
19. persoonlijke wearables die op een menselijk lichaam moeten worden gedragen of geplaatst en bedoeld zijn voor gezondheidsmonitoring (zoals tracking) en die niet onder Verordening (EU) 2017/745 of (EU) 2017/746 vallen, of persoonlijke wearables die bestemd zijn voor gebruik door en voor kinderen
Klasse II
1. hypervisors en containerruntimesystemen die de gevirtualiseerde uitvoering van besturingssystemen en soortgelijke omgevingen ondersteunen
2. firewalls, inbraakdetectiesystemen en inbraakpreventiesystemen
3. manipulatiebestendige microprocessoren
4. manipulatiebestendige microcontrollers
BIJLAGE IV
KRITIEKE PRODUCTEN MET DIGITALE ELEMENTEN
1. hardwareapparaten met beveiligingskastje
2. gateways voor slimme meters binnen slimme-metersystemen zoals gedefinieerd in artikel 2, punt 23), van Richtlijn (EU) 2019/944 van het Europees Parlement en de Raad ( 5 ) en andere apparaten voor geavanceerde beveiligingsdoeleinden, onder meer voor beveiligde cryptoverwerking
3. smartcards of soortgelijke apparaten, met inbegrip van secure elements (beveiligde elementen)
BIJLAGE V
EU-CONFORMITEITSVERKLARING
De in artikel 28 bedoelde EU-conformiteitsverklaring omvat alle volgende informatie:
1.
```

### eu-cyber-resilience-act-2024-2847 p-08e03d9828565794b19af93c (context by lk-e9d7b1c2-a71c-4bd3-9e82-c8d2a7f1000a)

```text
naam en type van het product met digitale elementen en eventuele aanvullende informatie die de unieke identificatie ervan mogelijk maakt
2.
naam en adres van de fabrikant of de gemachtigde vertegenwoordiger van de fabrikant
3.
een vermelding dat de EU-conformiteitsverklaring wordt verstrekt onder de uitsluitende verantwoordelijkheid van de aanbieder
4.
voorwerp van de verklaring (identificatie van het product met digitale elementen aan de hand waarvan het product kan worden getraceerd; indien passend kan een foto worden bijgevoegd)
5.
een verklaring dat het hierboven beschreven voorwerp van de verklaring in overeenstemming is met de desbetreffende harmonisatiewetgeving van de Unie
6.
verwijzingen naar alle gebruikte relevante geharmoniseerde normen of andere gemeenschappelijke specificaties of cyberbeveiligingscertificering met betrekking waartoe de conformiteitsverklaring is aangegeven
7.
indien van toepassing, de naam en het nummer van de aangemelde instantie, een beschrijving van de uitgevoerde conformiteitsbeoordelingsprocedure en de identificatie van het afgegeven certificaat;
8.
aanvullende informatie:
Ondertekend voor en namens:
(plaats en datum van afgifte):
(naam, functie) (handtekening):
BIJLAGE VI
VEREENVOUDIGDE EU-CONFORMITEITSVERKLARING
```

### eu-cyber-resilience-act-2024-2847 p-4ac09ad9316a61757a17ff48 (context by lk-f8c1d3a7-e8d2-4c71-9a3b-f1e7a9c20005)

```text
Elke aangemelde instantie brengt de andere aangemelde instanties op de hoogte van de door haar geweigerde, ingetrokken, geschorste of anderszins beperkte certificaten van EU-typeonderzoek en eventuele bijvoegsels daarbij, alsook, op verzoek, van de door haar verstrekte certificaten en bijvoegsels daarbij.
De Commissie, de lidstaten en de andere aangemelde instanties kunnen op verzoek een kopie van de certificaten van EU-typeonderzoek en eventuele bijvoegsels ontvangen. De Commissie en de lidstaten kunnen op verzoek een kopie van de technische documentatie en de resultaten van het door de aangemelde instantie verrichte onderzoek ontvangen. De aangemelde instantie bewaart een kopie van het certificaat van EU-typeonderzoek, de bijlagen en bijvoegsels daarbij, alsook het technisch dossier, met inbegrip van de door de fabrikant verstrekte documentatie, tot het einde van de geldigheidsduur van het certificaat.
10. De fabrikant houdt tot tien jaar na het in de handel brengen van het product met digitale elementen of gedurende de ondersteuningsperiode, indien die langer is, een kopie van het certificaat van EU-typeonderzoek en de bijlagen en bijvoegsels daarbij, samen met de technische documentatie, ter beschikking van de nationale autoriteiten.
11. De gemachtigde vertegenwoordiger van de fabrikant kan de in punt 3 bedoelde aanvraag indienen en de in de punten 7 en 10 vermelde verplichtingen vervullen, op voorwaarde dat de relevante verplichtingen in het mandaat gespecificeerd zijn.
Deel III Conformiteit met het type op basis van interne productiecontrole (op basis van module C)
1. Met “conformiteit met het type op basis van interne productiecontrole” wordt het gedeelte van een conformiteitsbeoordelingsprocedure bedoeld waarin de fabrikant de verplichtingen van de punten 2 en 3 nakomt en garandeert en verklaart dat de betrokken producten met digitale elementen in overeenstemming zijn met het type dat is beschreven in het certificaat van EU-typeonderzoek en aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I voldoen, en dat de fabrikant aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I voldoet.
2. Productie
De fabrikant neemt alle nodige maatregelen om ervoor te zorgen dat de productie en de monitoring daarvan garanderen dat de vervaardigde producten met digitale elementen in overeenstemming zijn met het goedgekeurde type dat is beschreven in het certificaat van EU-typeonderzoek en met de essentiële cyberbeveiligingsvereisten van deel I van bijlage I, en garandeert dat de fabrikant aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I voldoet.
3. Conformiteitsmarkering en conformiteitsverklaring
3.1.
De fabrikant brengt de CE-markering aan op elk afzonderlijk product met digitale elementen dat in overeenstemming is met het type dat is beschreven in het certificaat van EU-typeonderzoek en voldoet aan de toepasselijke vereisten van deze verordening.
3.2.
De fabrikant stelt voor elk productmodel een schriftelijke conformiteitsverklaring op en houdt die verklaring tot tien jaar na het in de handel brengen van het product met digitale elementen of gedurende de ondersteuningsperiode, indien die langer is, ter beschikking van de nationale autoriteiten. In de conformiteitsverklaring wordt het productmodel geïdentificeerd waarvoor de verklaring is opgesteld. Een kopie van de conformiteitsverklaring wordt op verzoek aan de relevante autoriteiten verstrekt.
4. Gemachtigde vertegenwoordiger
De in punt 3 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde vertegenwoordiger van de fabrikant, op voorwaarde dat de relevante verplichtingen in het mandaat gespecificeerd zijn.
Deel IV Conformiteit op basis van volledige kwaliteitsborging (op basis van module H)
1. Met “conformiteit op basis van volledige kwaliteitsborging” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen van de punten 2 en 5 van dit deel nakomt en op eigen verantwoordelijkheid garandeert en verklaart dat de betrokken producten met digitale elementen of productcategorieën aan alle essentiële cyberbeveiligingsvereisten van deel I van bijlage I voldoen en dat de door de fabrikant ingestelde procedures inzake de respons op kwetsbaarheden aan de vereisten van deel II van bijlage I voldoen.
2. Ontwerp, ontwikkeling, productie en respons op kwetsbaarheden van producten met digitale elementen
De fabrikant past een goedgekeurd kwaliteitssysteem als bedoeld in punt 3 toe op het ontwerp, de ontwikkeling en de eindproductcontrole en producttests van de betrokken producten met digitale elementen en op de respons op kwetsbaarheden, handhaaft de doeltreffendheid ervan gedurende de ondersteuningsperiode en is onderworpen aan toezicht als omschreven in punt 4.
3. Kwaliteitssysteem
```

### eu-cyber-resilience-act-2024-2847 p-886c3c688a250dff41ac2763 (cited by lk-f8c1d3a7-e8d2-4c71-9a3b-f1e7a9c20005)

```text
3.1.
De fabrikant dient voor de betrokken producten met digitale elementen bij een aangemelde instantie van zijn keuze een aanvraag tot beoordeling van zijn kwaliteitssysteem in.
De aanvraag omvat:
a)
de naam en het adres van de fabrikant en, indien de aanvraag wordt ingediend door de gemachtigde vertegenwoordiger van de fabrikant, de naam en het adres van die gemachtigde vertegenwoordiger;
b)
de technische documentatie voor één model van elke categorie producten met digitale elementen die bestemd is om te worden vervaardigd of ontwikkeld. De technische documentatie bevat, indien van toepassing, ten minste de in bijlage VII vermelde elementen;
c)
de documentatie over het kwaliteitssysteem, en
d)
een schriftelijke verklaring dat dezelfde aanvraag niet is ingediend bij een andere aangemelde instantie.
3.2.
Het kwaliteitssysteem waarborgt dat de producten met digitale elementen voldoen aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I en dat de door de fabrikant ingestelde procedures inzake de respons op kwetsbaarheden voldoen aan de cyberbeveiligingsvereisten van deel II van bijlage I.
Alle door de fabrikant vastgestelde elementen, vereisten en bepalingen worden systematisch en geordend gedocumenteerd in de vorm van schriftelijk vastgelegde beleidsmaatregelen, procedures en instructies. Aan de hand van die documentatie van het kwaliteitssysteem moeten de kwaliteitsprogramma’s, -plannen, -handboeken en -dossiers eenduidig kunnen worden geïnterpreteerd.
Zij bevat met name een behoorlijke beschrijving van:
a)
de kwaliteitsdoelstellingen en het organisatieschema, de verantwoordelijkheden en bevoegdheden van het management met betrekking tot ontwerp, ontwikkeling, productkwaliteit en respons op kwetsbaarheden;
b)
de technische ontwerp- en ontwikkelingsspecificaties, met inbegrip van normen, die zullen worden toegepast en, indien de relevante geharmoniseerde normen of technische specificaties niet volledig zullen worden toegepast, de middelen die zullen worden gebruikt om ervoor te zorgen dat aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I die op de producten met digitale elementen van toepassing zijn, wordt voldaan;
c)
```


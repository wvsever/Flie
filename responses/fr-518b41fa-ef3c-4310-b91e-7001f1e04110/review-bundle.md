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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 }
]
```

## lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6

- inputSha256: `42d4db64bc75d5f4bdce31698fbd31802b091ac2252e9ed930bb4bf79348f5f1`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-ba4b2e26fc3a9074923d25ce (context), eu-ai-act-regulation-2024-1689/p-b50d2def93e06e82b41964b0 (cited), eu-ai-act-regulation-2024-1689/p-00337c731c9b9f7c110fa370 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6","kind":"obligation","title":"High-risk AI decisions: notification to affected persons","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b50d2def93e06e82b41964b0","quote":"Onverminderd artikel 50 van deze verordening informeren gebruiksverantwoordelijken van in bijlage III bedoelde AI-systemen met een hoog risico die beslissingen met betrekking tot natuurlijke personen nemen of helpen nemen, de natuurlijke personen dat het AI-systeem met een hoog risico op hen wordt toegepast. Op AI-systemen met een hoog risico die voor rechtshandhavingsdoeleinden worden gebruikt, is artikel 13 van Richtlijn (EU) 2016/680 van toepassing."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"}],"actor":{"text":"Deployers of Annex III high-risk AI making or assisting decisions about natural persons.","evidenceIds":["e1"]},"action":{"text":"Inform affected natural persons that the high-risk AI system is applied to them.","evidenceIds":["e1"]},"conditions":[{"text":"Without prejudice to article 50.","evidenceIds":["e1"]}],"exceptions":[{"text":"For high-risk AI used for law enforcement, Directive 2016/680 article 13 applies.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions before applying.","Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-02","evidenceIds":["e2","e3"],"note":"Future rule. Article 26(11) of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3, and the record concerns only Annex III systems. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply to such systems from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0

- inputSha256: `94388c2aa6c8c9512d2145eebcbcd7f03f20826bf22ddceb5003af467033e59b`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-a08e2b4e68504d56169e7821 (context), eu-ai-act-regulation-2024-1689/p-d8a0aac205b4891fba2c60e7 (cited), eu-ai-act-regulation-2024-1689/p-7aca8284f01699e612a0c91d (cited), eu-ai-act-regulation-2024-1689/p-20153e11ac2ce5ce0a22e222 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0","kind":"definition","title":"AI Act Article 6(2) to (4): an Annex III system is high-risk unless it poses no significant risk and meets one of four conditions; a system that profiles natural persons is always high-risk","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Naast de in lid 1 bedoelde AI-systemen met een hoog risico worden ook AI-systemen zoals bedoeld in bijlage III als AI-systeem met een hoog risico beschouwd."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"In afwijking van lid 2 wordt een in bijlage III bedoeld AI-systeem niet als AI-systeem met een hoog risico beschouwd wanneer het geen significant risico op schade voor de gezondheid, veiligheid of de grondrechten van natuurlijke personen inhoudt, onder meer doordat het de uitkomst van de besluitvorming niet wezenlijk beïnvloedt."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"Een aanbieder die van mening is dat een in bijlage III bedoeld AI-systeem geen hoog risico inhoudt, documenteert zijn beoordeling voordat dat systeem in de handel wordt gebracht of in gebruik wordt gesteld. Die aanbieder is onderworpen aan de registratieverplichting van artikel 49, lid 2. Op verzoek van de nationale bevoegde autoriteiten verstrekt de aanbieder de documentatie van de beoordeling."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"De eerste alinea is van toepassing wanneer aan een van de volgende voorwaarden is voldaan:"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"het AI-systeem is bedoeld om een beperkte procedurele taak uit te voeren;"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"het AI-systeem is bedoeld om het resultaat van een eerder voltooide menselijke activiteit te verbeteren;"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"het AI-systeem is bedoeld om besluitvormingspatronen of afwijkingen van eerdere besluitvormingspatronen op te sporen en is niet bedoeld om de eerder voltooide menselijke beoordeling zonder behoorlijke menselijke toetsing te vervangen of te beïnvloeden, of"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"het AI-systeem is bedoeld om een voorbereidende taak uit te voeren voor een beoordeling die relevant is voor de in bijlage III vermelde gebruiksgevallen."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"Niettegenstaande de eerste alinea wordt een in bijlage III bedoeld AI-systeem altijd als een AI-systeem met een hoog risico beschouwd indien het AI-systeem profilering van natuurlijke personen uitvoert."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"}],"actor":{"text":"Classification rule. The provider that considers its Annex III system not high-risk carries the documentation and registration duties of paragraph 4.","evidenceIds":["e1","e3"]},"action":{"text":"An AI system referred to in Annex III is high-risk (paragraph 2), unless the derogation of paragraph 3 applies.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The AI system is one referred to in Annex III.","evidenceIds":["e1"]}],"exceptions":[{"text":"Derogation (paragraph 3): an Annex III system is not high-risk when it poses no significant risk of harm to the health, safety or fundamental rights of natural persons, including by not materially influencing the outcome of decision-making.","evidenceIds":["e2"]},{"text":"The derogation applies only when at least one of these conditions is met: the system is intended (a) to perform a narrow procedural task; (b) to improve the result of a previously completed human activity; (c) to detect decision-making patterns or deviations from prior decision-making patterns, and is not meant to replace or influence the previously completed human assessment without proper human review; or (d) to perform a preparatory task for an assessment relevant to the Annex III use cases.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Limit on the derogation: an Annex III system that performs profiling of natural persons is always high-risk.","evidenceIds":["e9"]},{"text":"A provider that considers an Annex III system not high-risk must document its assessment before placing the system on the market or putting it into service, is subject to the registration duty of Article 49(2), and must provide the documentation at the request of the national competent authorities (paragraph 4).","evidenceIds":["e3"]}],"timing":[{"text":"Article 6, except paragraph 5, applies from 2 December 2027 to systems classified as high-risk under Article 6(2) and Annex III (Article 113, third paragraph, point (c)(i)).","evidenceIds":["e10","e11"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026 (source eu-ai-act-regulation-2024-1689). The amending Regulation (EU) 2026/1744 was read only through its effect in that text (mark M1); the authentic Official Journal texts are not archived and were not read. No classification of Flie is inferred.","Art. 111(2) has a transitional rule for high-risk systems placed on the market or put into service before the application date; it was read and is not restated here.","The Commission may add, change or delete the conditions of paragraph 3, second subparagraph, by delegated act (paragraphs 6 and 7), and must issue guidelines on this article (paragraph 5). No such act or guidelines were found in the archive or read. The Annex III list itself is not restated here.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): the four alternative conditions, the profiling exclusion, the duties of paragraph 4 and the application date were added with quotations. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-02","evidenceIds":["e10","e12"],"note":"Future rule. Article 6(2) to (4) of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3, and the record concerns only Annex III systems. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply to such systems from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6c5dc037-b705-427f-8f03-b11022e533e9

- inputSha256: `823fe4d6ad0f296b8372dbd86d2cf4a0fe80c73a507a93028fdc1e3b10398cca`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-9ec2b25be323a5c69b79e1f6 (cited), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (cited), eu-ai-act-regulation-2024-1689/p-1c95c6f70291caf1e55973c9 (context), eu-ai-act-regulation-2024-1689/p-82ba88da3531e9da3a7030a8 (context), eu-ai-act-regulation-2024-1689/p-9c31354c79407ae58bee5cbb (cited), eu-ai-act-regulation-2024-1689/p-1aaf89203c2be396e0ded12f (context), eu-ai-act-regulation-2024-1689/p-d2d279a1ace58a9a1f4728e4 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c5dc037-b705-427f-8f03-b11022e533e9","kind":"obligation","title":"AI Act Article 10(3): training, validation and testing datasets of high-risk AI systems must be relevant, sufficiently representative and, as far as possible, free of errors and complete in view of the intended purpose","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1e646a810cbb6185380a119d","quote":"Datasets voor training, validatie en tests zijn relevant, voldoende representatief, en zoveel mogelijk foutenvrij en volledig met het oog op het beoogde doel."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1e646a810cbb6185380a119d","quote":"De datasets hebben bovendien de passende statistische kenmerken, onder meer, waar van toepassing, met betrekking tot de personen of groepen personen ten aanzien van wie de AI-systemen met een hoog risico moeten worden gebruikt."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9c31354c79407ae58bee5cbb","quote":"Aanbieders van AI-systemen met een hoog risico:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9c31354c79407ae58bee5cbb","quote":"zorgen ervoor dat hun AI-systemen met een hoog risico in overeenstemming zijn met de eisen van afdeling 2;"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1e646a810cbb6185380a119d","quote":"Deze kenmerken van de datasets kunnen op het niveau van de afzonderlijke datasets of combinatie daarvan worden verwezenlijkt."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9ec2b25be323a5c69b79e1f6","quote":"AI-systemen met een hoog risico die technieken gebruiken die het trainen van AI-modellen met data omvatten, worden ontwikkeld op basis van datasets voor training, validatie en tests die voldoen aan de in de leden 2, 3 en 4 van dit artikel en de in artikel 4 bis, lid 1, bedoelde kwaliteitscriteria, telkens wanneer dergelijke datasets worden gebruikt."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1e646a810cbb6185380a119d","quote":"Voor de ontwikkeling van AI-systemen met een hoog risico die geen technieken voor de training van AI-modellen gebruiken, zijn de leden 2, 3 en 4 van dit artikel en artikel 4 bis, lid 1, uitsluitend van toepassing op de datasets voor tests."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"}],"actor":{"text":"Provider of a high-risk AI system, who must ensure that the system complies with Section 2 of Chapter III (which contains Article 10).","evidenceIds":["e3","e4"]},"action":{"text":"Must ensure that the training, validation and testing datasets are relevant, sufficiently representative and, as far as possible, free of errors and complete in view of the intended purpose, and that they have the appropriate statistical properties, including, where applicable, as regards the persons or groups of persons in relation to whom the system is to be used. These characteristics may be met at the level of individual datasets or of a combination of them.","evidenceIds":["e1","e2","e5","e4"]},"conditions":[{"text":"The high-risk system uses techniques involving the training of AI models with data, whenever training, validation and testing datasets are used (Article 10(1)).","evidenceIds":["e6"]},{"text":"For high-risk systems that do not use techniques involving the training of AI models, the rule applies only to the testing datasets (Article 10(6)).","evidenceIds":["e7"]}],"exceptions":[{"text":"Article 10 does not apply to Article 6(1) high-risk systems related to products under the legislation in Annex I, Section B: only Articles 6(1), 60a and 102 to 112 apply to them.","evidenceIds":["e8"]}],"timing":[{"text":"Chapter III, Section 2, applies from 2 December 2027 to systems that are high-risk under Article 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under Article 6(1) and Annex I.","evidenceIds":["e9","e10","e11"]},{"text":"For high-risk systems placed on the market or put into service before the application date of Chapter III, operators are covered only if the design is significantly changed from that date (Article 111(2); the large-scale IT systems of Article 111(1) have their own rule). Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e12","e13"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744 (OJ L 1744, 24.7.2026). The authentic Official Journal acts, the amending regulation itself and any change after 27 July 2026 are not in the archive. The English wording is a translation.","Whether a system is high-risk is a separate question under Article 6 with Annex I or III; no classification of Flie or of any company system is inferred. The rule does not cover data in general, nor AI systems that are not high-risk.","Under Article 2(13), delegated acts may limit the application of Articles 9 to 15 for Article 6(1) high-risk systems; whether any such act exists was not checked. The other exclusions of Article 2, and the criteria of Articles 10(2), 10(4) and 4a(1), are outside this record.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im3): the datasets were named, the Article 10(1) and 10(6) triggers were recorded as conditions, and the provider duty, the individual-or-combined option and the application dates were added with evidence. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e9","e14","e11"],"note":"Future rule. Article 10 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb

- inputSha256: `b77fc1c5349ea7ebf83b3955d236c4adc97388290be91b0321a999d514019763`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-8c8d8f6790acb369c67243e9 (context), eu-ai-act-regulation-2024-1689/p-ba4b2e26fc3a9074923d25ce (cited), eu-ai-act-regulation-2024-1689/p-b50d2def93e06e82b41964b0 (context), eu-ai-act-regulation-2024-1689/p-a08e2b4e68504d56169e7821 (context), eu-ai-act-regulation-2024-1689/p-d8a0aac205b4891fba2c60e7 (cited), eu-ai-act-regulation-2024-1689/p-7aca8284f01699e612a0c91d (cited), eu-ai-act-regulation-2024-1689/p-20153e11ac2ce5ce0a22e222 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb","kind":"obligation","title":"Deployers of high-risk AI systems must assign human oversight to people with the necessary competence, training, authority and support","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-ba4b2e26fc3a9074923d25ce","quote":"Gebruiksverantwoordelijken dragen het menselijk toezicht op aan natuurlijke personen die over de nodige bekwaamheid, opleiding en autoriteit beschikken en de nodige ondersteuning krijgen."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"wordt een AI-systeem als AI-systeem met een hoog risico beschouwd wanneer aan beide van de volgende voorwaarden is voldaan:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Naast de in lid 1 bedoelde AI-systemen met een hoog risico worden ook AI-systemen zoals bedoeld in bijlage III als AI-systeem met een hoog risico beschouwd."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"In afwijking van lid 2 wordt een in bijlage III bedoeld AI-systeem niet als AI-systeem met een hoog risico beschouwd wanneer het geen significant risico op schade voor de gezondheid, veiligheid of de grondrechten van natuurlijke personen inhoudt"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"Niettegenstaande de eerste alinea wordt een in bijlage III bedoeld AI-systeem altijd als een AI-systeem met een hoog risico beschouwd indien het AI-systeem profilering van natuurlijke personen uitvoert."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"}],"actor":{"text":"Deployers of high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"Assign human oversight to natural persons who have the necessary competence, training and authority and receive the necessary support.","evidenceIds":["e1"]},"conditions":[{"text":"The AI system is high-risk: under Article 6(1) when both product-related conditions are met, or under Article 6(2) when it is listed in Annex III, unless the Article 6(3) derogation applies. An Annex III system that profiles natural persons is always high-risk.","evidenceIds":["e2","e3","e4","e5"]}],"exceptions":[{"text":"Article 26 does not apply to Article 6(1) high-risk systems related to products under the legislation in Annex I, Section B: only Articles 6(1), 60a and 102 to 112 apply to them.","evidenceIds":["e6"]}],"timing":[{"text":"Chapter III, Sections 1 to 3 (which include Article 26) apply from 2 December 2027 to systems that are high-risk under Article 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under Article 6(1) and Annex I.","evidenceIds":["e7","e8","e9"]},{"text":"For high-risk systems placed on the market or put into service before the application date of Chapter III, operators are covered only if the design is significantly changed from that date (Article 111(2); the large-scale IT systems of Article 111(1) have their own rule). Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e10","e11"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744 (OJ L 1744, 24.7.2026) and two corrigenda. The authentic Official Journal acts, the amending regulation itself and any change after 27 July 2026 are not in the archive.","Whether a particular system is high-risk is a separate question under Article 6 with Annex I or III; no classification of Flie or of any company system is inferred. The other exclusions of Article 2 are not modelled here.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e7","e12","e9"],"note":"Future rule. Article 26 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-70b58898-5f13-44db-88a4-e6159ccc3de3

- inputSha256: `e996bbcfaa993676502bda48585b8b03779ea81c47ab4b88a4c7d33c0ff5483f`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-8c8d8f6790acb369c67243e9 (context), eu-ai-act-regulation-2024-1689/p-ba4b2e26fc3a9074923d25ce (cited), eu-ai-act-regulation-2024-1689/p-b50d2def93e06e82b41964b0 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-70b58898-5f13-44db-88a4-e6159ccc3de3","kind":"obligation","title":"High-risk AI deployer input data relevance and representativeness","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-ba4b2e26fc3a9074923d25ce","quote":"Onverminderd de leden 1 en 2 zorgt de gebruiksverantwoordelijke, voor zover hij controle heeft over de inputdata, ervoor dat de inputdata relevant en voldoende representatief zijn voor het beoogde doel van het AI-systeem met een hoog risico."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Deployer of a high-risk AI system.","evidenceIds":["e1"]},"action":{"text":"Ensure input data are relevant and sufficiently representative for the system's intended purpose.","evidenceIds":["e1"]},"conditions":[{"text":"To the extent that the deployer controls input data.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify articles 2, 3, 6, 113, annexes, authentic amendments and role-specific applicability. No classification of Flie as a high-risk AI system is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim lists are not proof that no additional conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4"],"note":"Future rule. Article 26 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1

- inputSha256: `4519a608c2db522a1f69af472b79926f3968b0fc83e6e886d2d86bb6e49861fb`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-8c8d8f6790acb369c67243e9 (context), eu-ai-act-regulation-2024-1689/p-ba4b2e26fc3a9074923d25ce (cited), eu-ai-act-regulation-2024-1689/p-b50d2def93e06e82b41964b0 (context), eu-ai-act-regulation-2024-1689/p-a08e2b4e68504d56169e7821 (context), eu-ai-act-regulation-2024-1689/p-d8a0aac205b4891fba2c60e7 (cited), eu-ai-act-regulation-2024-1689/p-7aca8284f01699e612a0c91d (cited), eu-ai-act-regulation-2024-1689/p-20153e11ac2ce5ce0a22e222 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1","kind":"obligation","title":"Employers who deploy a high-risk AI system at the workplace must first inform workers' representatives and the affected workers","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-ba4b2e26fc3a9074923d25ce","quote":"Voordat een AI-systeem met een hoog risico op de werkplek in gebruik wordt gesteld of wordt gebruikt, delen gebruiksverantwoordelijken die werkgever zijn werknemersvertegenwoordigers en de betrokken werknemers mee dat zij zullen worden onderworpen aan het gebruik van het AI-systeem met een hoog risico."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-ba4b2e26fc3a9074923d25ce","quote":"Deze informatie wordt, indien van toepassing, verstrekt in overeenstemming met de in het Unie- en nationaal recht vastgelegde regels en procedures en de praktijk inzake informatie van werknemers en hun vertegenwoordigers."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"wordt een AI-systeem als AI-systeem met een hoog risico beschouwd wanneer aan beide van de volgende voorwaarden is voldaan:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Naast de in lid 1 bedoelde AI-systemen met een hoog risico worden ook AI-systemen zoals bedoeld in bijlage III als AI-systeem met een hoog risico beschouwd."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"In afwijking van lid 2 wordt een in bijlage III bedoeld AI-systeem niet als AI-systeem met een hoog risico beschouwd wanneer het geen significant risico op schade voor de gezondheid, veiligheid of de grondrechten van natuurlijke personen inhoudt"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"Niettegenstaande de eerste alinea wordt een in bijlage III bedoeld AI-systeem altijd als een AI-systeem met een hoog risico beschouwd indien het AI-systeem profilering van natuurlijke personen uitvoert."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Deze verordening belet de Unie of de lidstaten niet om wettelijke of bestuursrechtelijke bepalingen te handhaven of in te voeren die gunstiger zijn voor werknemers wat betreft de bescherming van hun rechten met betrekking tot het gebruik van AI-systemen door werkgevers, of om de toepassing van voor werknemers gunstigere collectieve overeenkomsten aan te moedigen of toe te staan."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"}],"actor":{"text":"Deployers who are employers.","evidenceIds":["e1"]},"action":{"text":"Inform workers' representatives and the affected workers that they will be subject to the use of the high-risk AI system.","evidenceIds":["e1"]},"conditions":[{"text":"The AI system is high-risk: under Article 6(1) when both product-related conditions are met, or under Article 6(2) when it is listed in Annex III, unless the Article 6(3) derogation applies. An Annex III system that profiles natural persons is always high-risk.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Where applicable, the information is given in accordance with the rules and procedures laid down in Union and national law and practice on information of workers and their representatives.","evidenceIds":["e2"]},{"text":"The Regulation does not prevent Union or national provisions, or collective agreements, that are more favourable to workers as regards the use of AI systems by employers.","evidenceIds":["e7"]}],"exceptions":[{"text":"Article 26 does not apply to Article 6(1) high-risk systems related to products under the legislation in Annex I, Section B: only Articles 6(1), 60a and 102 to 112 apply to them.","evidenceIds":["e8"]}],"timing":[{"text":"Before the high-risk AI system is put into service or used at the workplace.","evidenceIds":["e1"]},{"text":"Chapter III, Sections 1 to 3 (which include Article 26) apply from 2 December 2027 to systems that are high-risk under Article 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under Article 6(1) and Annex I.","evidenceIds":["e9","e10","e11"]},{"text":"For high-risk systems placed on the market or put into service before the application date of Chapter III, operators are covered only if the design is significantly changed from that date (Article 111(2); the large-scale IT systems of Article 111(1) have their own rule). Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e12","e13"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744 (OJ L 1744, 24.7.2026) and two corrigenda. The authentic Official Journal acts, the amending regulation itself and any change after 27 July 2026 are not in the archive.","Whether a particular system is high-risk is a separate question under Article 6 with Annex I or III; no classification of Flie or of any company system is inferred. The other exclusions of Article 2 are not modelled here.","The Belgian rules on informing workers and their representatives, including any collective agreement on new technology, are not identified or bound here. The quoted text sets no number of days of notice and no consultation duty; whether Belgian law adds one is unknown.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e9","e14","e11"],"note":"Future rule. Article 26 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7f7242d5-01bc-45fb-994e-988bf2f2c450

- inputSha256: `9c6b71b5198f7ddbb31cf1a827e9b1dbb3b6028efafcdd8cbe1ac4cb85b54976`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-7a4221d1523b449dd173904c (context), eu-ai-act-regulation-2024-1689/p-4610159d3ebe1733394d90a7 (cited), eu-ai-act-regulation-2024-1689/p-d1598328f41fd4dd23bbbe33 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f7242d5-01bc-45fb-994e-988bf2f2c450","kind":"obligation","title":"Annex III high-risk AI provider EU database registration","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4610159d3ebe1733394d90a7","quote":"Alvorens een in bijlage III vermeld AI-systeem met een hoog risico, met uitzondering van de in punt 2 van bijlage III vermelde AI-systemen met een hoog risico, in de handel te brengen of in gebruik te stellen, registreert de aanbieder of in voorkomend geval de gemachtigde zichzelf en zijn systeem in de in artikel 71 bedoelde EU-databank."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"}],"actor":{"text":"Provider or authorised representative where applicable.","evidenceIds":["e1"]},"action":{"text":"Register itself and its Annex III high-risk system in the article 71 EU database.","evidenceIds":["e1"]},"exceptions":[{"text":"Annex III point 2 systems excluded from this paragraph; check other registration requirements.","evidenceIds":["e1"]}],"timing":[{"text":"Before placing on the market or putting into service.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text; verify articles 2, 6, 113, relevant annexes, authentic amendments and role-specific applicability. No classification of Flie as high-risk is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-02","evidenceIds":["e2","e3","e4"],"note":"Latest start among the parts the rule needs. Article 49(1) concerns Annex III high-risk systems, and Article 6 applies to Annex III systems only from 2 December 2027 (Article 113, as changed by Regulation (EU) 2026/1744). Article 49 itself is in Chapter III, Section 5, which falls under the general application date of 2 August 2026; whether it already has effect before 2 December 2027 is not settled in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-86528e30-034f-40e3-91b6-8ccea68cf8ea

- inputSha256: `22dd8a5de774a009ee84e124398660916ed0f037048d4f77e6ba2e22610ab573`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-b9e53df5285f5a68bf6e9da3 (context), eu-ai-act-regulation-2024-1689/p-986d5b3c00a1ccb5f2c614c3 (cited), eu-ai-act-regulation-2024-1689/p-1cfbacdaedf6038df26a7167 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86528e30-034f-40e3-91b6-8ccea68cf8ea","kind":"prohibition","title":"AI Act social scoring prohibition","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-986d5b3c00a1ccb5f2c614c3","quote":"het in de handel brengen, het in gebruik stellen of het gebruiken van AI-systemen voor de evaluatie of classificatie van natuurlijke personen of groepen personen gedurende een bepaalde periode op basis van hun sociale gedrag of bekende, afgeleide of voorspelde persoonlijke of persoonlijkheidskenmerken, waarbij de sociale score een of beide van de volgende gevolgen heeft:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-986d5b3c00a1ccb5f2c614c3","quote":"de nadelige of ongunstige behandeling van bepaalde natuurlijke personen of groepen personen in een sociale context die geen verband houdt met de context waarin de data oorspronkelijk werden gegenereerd of verzameld;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-986d5b3c00a1ccb5f2c614c3","quote":"de nadelige of ongunstige behandeling van bepaalde natuurlijke personen of groepen personen die ongerechtvaardigd of onevenredig met hun sociale gedrag of de ernst hiervan is;"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"de hoofdstukken I en II van toepassing met ingang van 2 februari 2025"}],"actor":{"text":"Actors marketing, putting into service or using the described AI systems.","evidenceIds":["e1"]},"action":{"text":"Do not market, put into service or use social scoring AI where either prohibited adverse-treatment result follows.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The AI system is used to evaluate or classify natural persons or groups of persons over a certain period, based on their social behaviour or on known, inferred or predicted personal or personality characteristics.","evidenceIds":["e1"]},{"text":"Either adverse treatment in an unrelated social context or adverse treatment unjustified or disproportionate to the social behaviour or its seriousness.","evidenceIds":["e2","e3"]}],"limitations":["Archived consolidated text of 27 July 2026; verify articles 2, 3, 6, 113, annexes, authentic amendments and role-specific applicability. No classification of Flie as a high-risk AI system is inferred.","Research proposition, not validated; empty claim lists are not proof that no additional conditions or exceptions exist.","Not read: the authentic Official Journal texts of Regulation (EU) 2024/1689 and of amending Regulation (EU) 2026/1744 with recitals and corrigenda, the other instruments the Regulation refers to, and Belgian implementing legislation. This record rests on the archived informative Dutch consolidation only."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-02-02","evidenceIds":["e4"],"note":"Article 5(1)(c) of Regulation (EU) 2024/1689 (AI Act) is in Chapter II, which applies from 2 February 2025 (Article 113). The later date of 2 December 2026 concerns other points of Article 5. The quoted text is original wording, not changed by Regulation (EU) 2026/1744."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-873324c6-b57f-4bb5-bbf2-4c8f78196032

- inputSha256: `1c35c6f9789a5210af8a02dd8f24861548189a4a48962baf3c6ad01ee4ddd562`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-ba4b2e26fc3a9074923d25ce (context), eu-ai-act-regulation-2024-1689/p-b50d2def93e06e82b41964b0 (cited), eu-ai-act-regulation-2024-1689/p-00337c731c9b9f7c110fa370 (context), eu-ai-act-regulation-2024-1689/p-a08e2b4e68504d56169e7821 (context), eu-ai-act-regulation-2024-1689/p-d8a0aac205b4891fba2c60e7 (cited), eu-ai-act-regulation-2024-1689/p-7aca8284f01699e612a0c91d (cited), eu-ai-act-regulation-2024-1689/p-20153e11ac2ce5ce0a22e222 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-ae321e69025d5cc91ee3d826 (cited), eu-ai-act-regulation-2024-1689/p-8626d14396ff64b24c30c090 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-873324c6-b57f-4bb5-bbf2-4c8f78196032","kind":"obligation","title":"Deployers of high-risk AI systems must, where applicable, use the provider information of Article 13 for a data protection impact assessment they already owe","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b50d2def93e06e82b41964b0","quote":"Indien van toepassing, gebruiken gebruiksverantwoordelijken van AI-systemen met een hoog risico de informatie die op grond van artikel 13 van deze verordening wordt verstrekt om hun verplichting na te komen om een gegevensbeschermingseffectbeoordeling uit te voeren op grond van artikel 35 van Verordening (EU) 2016/679 of artikel 27 van Richtlijn (EU) 2016/680."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"wordt een AI-systeem als AI-systeem met een hoog risico beschouwd wanneer aan beide van de volgende voorwaarden is voldaan:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Naast de in lid 1 bedoelde AI-systemen met een hoog risico worden ook AI-systemen zoals bedoeld in bijlage III als AI-systeem met een hoog risico beschouwd."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"In afwijking van lid 2 wordt een in bijlage III bedoeld AI-systeem niet als AI-systeem met een hoog risico beschouwd wanneer het geen significant risico op schade voor de gezondheid, veiligheid of de grondrechten van natuurlijke personen inhoudt"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"Niettegenstaande de eerste alinea wordt een in bijlage III bedoeld AI-systeem altijd als een AI-systeem met een hoog risico beschouwd indien het AI-systeem profilering van natuurlijke personen uitvoert."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Onverminderd artikel 4 bis en artikel 59 van deze verordening laat deze verordening de Verordeningen (EU) 2016/679 of (EU) 2018/1725, of de Richtlijnen 2002/58/EG of (EU) 2016/680 onverlet."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-ae321e69025d5cc91ee3d826","quote":"kan de gebruiksverantwoordelijke, bij het uitvoeren van de in lid 1 van dit artikel bedoelde effectbeoordeling op het gebied van de grondrechten, kruisverwijzingen naar de desbetreffende delen van die gegevensbeschermingseffectbeoordeling, dan wel relevante delen daarvan opnemen in de effectbeoordeling op het gebied van de grondrechten."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"}],"actor":{"text":"Deployers of high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"Use the information provided under Article 13 of the AI Act to comply with their obligation to carry out a data protection impact assessment.","evidenceIds":["e1"]},"conditions":[{"text":"Only where the deployer has such an obligation under Article 35 of Regulation (EU) 2016/679 or Article 27 of Directive (EU) 2016/680; this provision does not itself require an assessment from every deployer.","evidenceIds":["e1"]},{"text":"The AI system is high-risk: under Article 6(1) when both product-related conditions are met, or under Article 6(2) when it is listed in Annex III, unless the Article 6(3) derogation applies. An Annex III system that profiles natural persons is always high-risk.","evidenceIds":["e2","e3","e4","e5"]},{"text":"The AI Act leaves Regulation (EU) 2016/679 and Directive (EU) 2016/680 unaffected, so the assessment duty exists independently of the dates below. The fundamental rights impact assessment of Article 27 of the AI Act is a different assessment, which may cross-refer to or include parts of the data protection impact assessment.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Article 26 does not apply to Article 6(1) high-risk systems related to products under the legislation in Annex I, Section B: only Articles 6(1), 60a and 102 to 112 apply to them.","evidenceIds":["e8"]}],"timing":[{"text":"Chapter III, Sections 1 to 3 (which include Article 26) apply from 2 December 2027 to systems that are high-risk under Article 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under Article 6(1) and Annex I.","evidenceIds":["e9","e10","e11"]},{"text":"For high-risk systems placed on the market or put into service before the application date of Chapter III, operators are covered only if the design is significantly changed from that date (Article 111(2); the large-scale IT systems of Article 111(1) have their own rule). Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e12","e13"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744 (OJ L 1744, 24.7.2026) and two corrigenda. The authentic Official Journal acts, the amending regulation itself and any change after 27 July 2026 are not in the archive.","Whether a particular system is high-risk is a separate question under Article 6 with Annex I or III; no classification of Flie or of any company system is inferred. The other exclusions of Article 2 are not modelled here.","Whether a data protection impact assessment is required is decided by Article 35 of Regulation (EU) 2016/679 or Article 27 of Directive (EU) 2016/680, whose conditions are not modelled here.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e9","e14","e11"],"note":"Future rule. Article 26 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0

- inputSha256: `5ddea912520dcdc5adb08b1d1d2dec6e05dbbc052ef8419c65f9ba61bae8dbdc`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-f07ed3fdc290e2c8ed5ad87b (context), eu-ai-act-regulation-2024-1689/p-accce67ba9f052c8780ac4f1 (cited), eu-ai-act-regulation-2024-1689/p-e1d4c65904881baeaa2683e4 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0","kind":"obligation","title":"High-risk AI quality management proportionate to provider size","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-accce67ba9f052c8780ac4f1","quote":"De uitvoering van de in lid 1 bedoelde aspecten is evenredig aan de omvang van de organisatie van de aanbieder, met name als de aanbieder een kmo is, met inbegrip van een start-up, of een kleine midcaponderneming. Aanbieders voldoen hoe dan ook aan de striktheid en het beschermingsniveau die nodig zijn om te garanderen dat hun AI-systemen met een hoog risico aan deze verordening voldoen."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"High-risk AI providers, especially SMEs, start-ups and small mid-caps.","evidenceIds":["e1"]},"action":{"text":"Implement quality-management aspects proportionately to organisation size while maintaining required rigour and protection.","evidenceIds":["e1"]},"limitations":["Archived consolidated text; verify articles 2, 6, 113, relevant annexes, authentic amendments and role-specific applicability. No classification of Flie as high-risk is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4"],"note":"Future rule. Article 17 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3

- inputSha256: `ee0b8d4ca5d2cde33ad55ceb49126cea722b4809aaf73fad8a1ae608077b22c4`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-d2d279a1ace58a9a1f4728e4 (context), eu-ai-act-regulation-2024-1689/p-9ec2b25be323a5c69b79e1f6 (cited), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3","kind":"obligation","title":"High-risk AI training and validation data governance","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9ec2b25be323a5c69b79e1f6","quote":"AI-systemen met een hoog risico die technieken gebruiken die het trainen van AI-modellen met data omvatten, worden ontwikkeld op basis van datasets voor training, validatie en tests die voldoen aan de in de leden 2, 3 en 4 van dit artikel en de in artikel 4 bis, lid 1, bedoelde kwaliteitscriteria, telkens wanneer dergelijke datasets worden gebruikt."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9ec2b25be323a5c69b79e1f6","quote":"processen voor dataverzameling en de oorsprong van de data en, in het geval van persoonsgegevens, het oorspronkelijke doel van de dataverzameling;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Providers developing high-risk AI using data-trained AI models.","evidenceIds":["e1"]},"action":{"text":"Use training, validation and test datasets meeting referenced quality criteria whenever used.","evidenceIds":["e1"]},"conditions":[{"text":"Data governance must address collection processes, data origin and original collection purpose for personal data.","evidenceIds":["e2"]}],"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. No legal classification of Flie is inferred.","Research proposition reviewed by Opus against the saved texts, not validated, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e3","e4","e5"],"note":"Future rule. Article 10 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-99f839a8-a882-40be-ae63-1b2d08ed4c06

- inputSha256: `96af2af9afc5e71414bf732284cf89a5c62323f481ab05c2918ece4e1a5f0736`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-d1598328f41fd4dd23bbbe33 (context), eu-ai-act-regulation-2024-1689/p-aec36169b0562a76aa9daf1f (cited), eu-ai-act-regulation-2024-1689/p-518476543e71a9381f1ab7f2 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (cited), eu-ai-act-regulation-2024-1689/p-83059fe26d5bf1956c357bfb (context), eu-ai-act-regulation-2024-1689/p-a69254c723e2e48d596e50cb (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (cited), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99f839a8-a882-40be-ae63-1b2d08ed4c06","kind":"obligation","title":"AI Act Article 50(1): providers must design AI systems intended to interact directly with natural persons so that those persons are informed that they are interacting with an AI system, unless this is obvious","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-aec36169b0562a76aa9daf1f","quote":"Aanbieders zorgen ervoor dat AI-systemen die voor directe interactie met natuurlijke personen zijn bedoeld, zodanig worden ontworpen en ontwikkeld dat de betrokken natuurlijke personen worden geïnformeerd dat zij interageren met een AI-systeem, tenzij dit duidelijk is vanuit het oogpunt van een normaal geïnformeerde en redelijk omzichtige en oplettende natuurlijke persoon, rekening houdend met de omstandigheden en de gebruikscontext."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-aec36169b0562a76aa9daf1f","quote":"De in de leden 1 tot en met 4 bedoelde informatie wordt uiterlijk op het moment van de eerste interactie of blootstelling op duidelijke en te onderscheiden wijze aan de betrokken natuurlijke personen verstrekt."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-aec36169b0562a76aa9daf1f","quote":"De informatie moet aan de toepasselijke toegankelijkheidseisen voldoen."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-aec36169b0562a76aa9daf1f","quote":"Deze verplichting is niet van toepassing op bij wet toegestane AI-systemen voor het opsporen, voorkomen, onderzoeken of vervolgen van strafbare feiten, met inachtneming van passende waarborgen voor de rechten en vrijheden van derden, tenzij die systemen voor het publiek beschikbaar zijn om een strafbaar feit te melden."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c6cc145a980745bb25482c9a","quote":"„aanbieder”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem of een AI-model voor algemene doeleinden ontwikkelt of laat ontwikkelen en dat systeem of model in de handel brengt of het AI-systeem in gebruik stelt onder de eigen naam of merk, al dan niet tegen betaling;"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c974e5fde47e9bc3520e1887","quote":"Deze verordening is van toepassing op:"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c974e5fde47e9bc3520e1887","quote":"aanbieders die AI-systemen in de Unie in de handel brengen of in gebruik stellen, of AI-modellen voor algemene doeleinden in de handel brengen, ongeacht of deze aanbieders in de Unie of in een derde land zijn gevestigd of er zich bevinden;"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c974e5fde47e9bc3520e1887","quote":"aanbieders en gebruiksverantwoordelijken van AI-systemen die in een derde land zijn gevestigd of er zich bevinden, indien de output van het AI-systeem in de Unie wordt gebruikt;"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Deze verordening is niet van toepassing op AI-systemen die worden vrijgegeven onder vrije en opensource licenties, tenzij zij in de handel worden gebracht of in gebruik worden gesteld als AI-systemen met een hoog risico of als een AI-systeem dat onder artikel 5 of artikel 50 valt."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4c42de263b20eef7e80a0c15","quote":"21. Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad (PB L 165 van 29.6.2023, blz. 1, ELI: http://data.europa.eu/eli/reg/2023/1230/oj)."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Deze verordening is niet van toepassing op AI-systemen wanneer en in zover die uitsluitend in de handel worden gebracht, in gebruik worden gesteld of, al dan niet gewijzigd, worden gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert."},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Deze verordening is niet van toepassing op AI-systemen die niet in de Unie in de handel worden gebracht of in gebruik worden gesteld en waarvan de output in de Unie uitsluitend wordt gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert."},{"id":"e15","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Deze verordening is niet van toepassing op AI-systemen of AI-modellen, met inbegrip van hun output, die specifiek zijn ontwikkeld en in gebruik gesteld met wetenschappelijk onderzoek en wetenschappelijke ontwikkeling als enig doel."},{"id":"e16","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Deze verordening is niet van toepassing op onderzoeks-, test- of ontwikkelingsactiviteiten met betrekking tot AI-systemen of AI-modellen voor zij in de handel worden gebracht of in gebruik worden gesteld. Dergelijke activiteiten worden uitgevoerd in overeenstemming met het toepasselijke Unierecht. Testen onder reële omstandigheden vallen niet onder die uitsluiting."},{"id":"e17","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e18","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e19","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e20","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;."},{"id":"e21","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e22","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, lid 3, punt a), worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht."}],"actor":{"text":"Providers of AI systems intended for direct interaction with natural persons.","evidenceIds":["e1"]},"action":{"text":"Must ensure that these systems are designed and developed in such a way that the natural persons concerned are informed that they are interacting with an AI system. The information must be given in a clear and distinguishable way and meet the applicable accessibility requirements (Article 50(5)).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The person is a provider: a natural or legal person, public authority, agency or other body that develops an AI system, or has one developed, and places it on the market or puts it into service under its own name or trademark, whether for payment or free of charge (Article 3(3)). A company that has a chatbot developed and puts it into service under its own name can therefore be a provider.","evidenceIds":["e6"]},{"text":"The Regulation applies to the provider (Article 2(1)): the provider places the AI system on the market or puts it into service in the Union, wherever the provider is established; or the provider is established or located in a third country and the output of the system is used in the Union.","evidenceIds":["e7","e8","e9"]},{"text":"A free and open-source licence does not take the system out of the Regulation: the open-source exclusion does not cover AI systems that fall under Article 50 (Article 2(12)).","evidenceIds":["e10"]}],"exceptions":[{"text":"The duty does not apply where the interaction with an AI system is obvious from the point of view of a reasonably well-informed, observant and circumspect natural person, taking into account the circumstances and the context of use.","evidenceIds":["e1"]},{"text":"The duty does not apply to AI systems authorised by law to detect, prevent, investigate or prosecute criminal offences, subject to appropriate safeguards for the rights and freedoms of third parties, unless those systems are available to the public to report a criminal offence.","evidenceIds":["e4"]},{"text":"The duty does not apply to AI systems that are high-risk under Article 6(1) and related to products under the legislation in Annex I, Section B: of the Regulation, only Article 6(1), Article 60a and Articles 102 to 112 apply to them (Article 2(2); Articles 57 to 59 apply under a separate condition). Section B includes the Machinery Regulation (EU) 2023/1230 (point 21).","evidenceIds":["e11","e12"]},{"text":"The Regulation as a whole does not apply to AI systems in so far as they are placed on the market, put into service or used exclusively for military, defence or national security purposes, nor to systems not placed on the market or put into service in the Union whose output is used in the Union exclusively for those purposes (Article 2(3)).","evidenceIds":["e13","e14"]},{"text":"The Regulation does not apply to AI systems specifically developed and put into service for the sole purpose of scientific research and development (Article 2(6)), nor to research, testing or development activity on AI systems before they are placed on the market or put into service. Testing in real-world conditions is not covered by that second exclusion (Article 2(8)).","evidenceIds":["e15","e16"]}],"timing":[{"text":"The information is given at the latest at the time of the first interaction or exposure (Article 50(5)).","evidenceIds":["e2"]},{"text":"Article 50 applies from 2 August 2026, the general application date. For high-risk systems that were already on the market or in service, see the transition of Article 111.","evidenceIds":["e5"]},{"text":"Transition for older high-risk systems (Article 111(2)): for high-risk AI systems (other than the large-scale IT systems of paragraph 1) placed on the market or put into service before the application date of Chapter III, the Regulation (except Article 5) applies to operators only if the design of the system is significantly changed from that date. Chapter III, Sections 1 to 3, applies from 2 December 2027 to systems that are high-risk under Article 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under Article 6(1) and Annex I. The paragraph speaks of the Regulation as a whole and not only of Chapter III. UNKNOWN: whether, and how far, it also postpones or removes the Article 50(1) duty of the provider of such an older high-risk system.","evidenceIds":["e17","e18","e19","e20"]},{"text":"Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply with the Regulation by 2 August 2030 (Article 111(2)).","evidenceIds":["e21"]},{"text":"AI systems that are components of the large-scale IT systems set up under the acts in Annex X and that were placed on the market or put into service before 2 August 2027 must be brought into line with the Regulation by 31 December 2030 (Article 111(1)).","evidenceIds":["e22"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744 (OJ L 1744, 24.7.2026). The authentic Official Journal acts, the amending regulation itself and any change after 27 July 2026 are not in the archive. The English wording is a translation.","The duty is not limited to high-risk systems: Article 50(1) covers every AI system intended for direct interaction with natural persons, apart from the exceptions recorded here. In particular, Article 2(2) takes Article 6(1) high-risk systems related to Annex I, Section B products out of Article 50. Whether a system is high-risk is a separate question under Article 6 with Annex I or III; no classification of Flie or of any company system is inferred.","Article 111 gives no transition for Article 50(1) for older systems that are not high-risk; its paragraph 4 gives one only for Article 50(2). The archived text does not say more about such older systems.","The duty rests on the provider; a company that only uses such a system is a deployer, whose own transparency duties (Article 50(3) and (4)) are outside this record. The accessibility requirements are not identified in Article 50. Article 50(6) leaves the requirements of Chapter III and other transparency obligations for deployers under Union or national law unaffected; these are not covered here.","The remaining rules of Article 2 (areas outside Union law, and third-country public authorities and international organisations under Article 2(4)) are not modelled here.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im3): the law-enforcement exception with its counter-exception was stated separately with evidence, and the timing and manner of Article 50(5) and the application date were added.","LR5 improvement 2026-12-24 (Opus, session claude-20261224-b26-im4): the Article 2(2) exception, the other general exclusions, the provider and territorial conditions and the Article 111 transitions were added with evidence, and the statement on high-risk systems was corrected."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-02","evidenceIds":["e5"],"note":"Article 50 of Regulation (EU) 2024/1689 (AI Act) is in Chapter IV, for which Article 113 sets no separate date, so the general application date of 2 August 2026 applies. Older high-risk systems have their own transition in Article 111, stated in the record."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9ed323d4-0c3d-4470-bc2c-077c122342b4

- inputSha256: `af765cdaa4ef4fb6d38cfe87c65796d6494c0d96f89e55cf1d3beb8ad49816e8`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-8c8d8f6790acb369c67243e9 (context), eu-ai-act-regulation-2024-1689/p-ba4b2e26fc3a9074923d25ce (cited), eu-ai-act-regulation-2024-1689/p-b50d2def93e06e82b41964b0 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ed323d4-0c3d-4470-bc2c-077c122342b4","kind":"deadline","title":"High-risk AI deployer log retention","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-ba4b2e26fc3a9074923d25ce","quote":"Gebruiksverantwoordelijken van AI-systemen met een hoog risico bewaren de logs die automatisch worden gegenereerd door dat AI-systeem met een hoog risico voor zover dergelijke logs onder hun controle vallen gedurende een periode die passend is voor het beoogde doel van het AI-systeem met een hoog risico, of ten minste zes maanden, tenzij anders is bepaald in het toepasselijke Unie- of nationaal recht, meer in het bijzonder het Unierecht over de bescherming van persoonsgegevens."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Deployers of high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"Keep automatically generated logs within their control.","evidenceIds":["e1"]},"exceptions":[{"text":"Different applicable Union or national law, particularly personal-data protection law.","evidenceIds":["e1"]}],"timing":[{"text":"Period appropriate to intended purpose; the archived Dutch text states at least six months as an alternative formulation. Verify authoritative interpretation before setting retention.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify articles 2, 3, 6, 113, annexes, authentic amendments and role-specific applicability. No classification of Flie as a high-risk AI system is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim lists are not proof that no additional conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4"],"note":"Future rule. Article 26 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9fe92d7b-bf77-436e-a0cc-695692491875

- inputSha256: `c2da3505533f65bdaaec3f6b0f3369693de91be55ae4fc22430ed7ff81796bd4`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-7a4221d1523b449dd173904c (context), eu-ai-act-regulation-2024-1689/p-4610159d3ebe1733394d90a7 (cited), eu-ai-act-regulation-2024-1689/p-d1598328f41fd4dd23bbbe33 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9fe92d7b-bf77-436e-a0cc-695692491875","kind":"obligation","title":"Article 6(3) non-high-risk AI provider registration","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4610159d3ebe1733394d90a7","quote":"Alvorens een AI-systeem in de handel te brengen of in gebruik te stellen dat naar oordeel van de aanbieder geen hoog risico inhoudt volgens artikel 6, lid 3, registreert die aanbieder of in voorkomend geval de gemachtigde zichzelf en dat systeem in de in artikel 71 bedoelde EU-databank."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"}],"actor":{"text":"Provider or authorised representative where applicable.","evidenceIds":["e1"]},"action":{"text":"Register itself and the system assessed as non-high-risk under article 6(3) in the article 71 EU database.","evidenceIds":["e1"]},"conditions":[{"text":"Specific assessment under article 6(3), not every non-high-risk AI system.","evidenceIds":["e1"]}],"timing":[{"text":"Before placing on the market or putting into service.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text; verify articles 2, 6, 113, relevant annexes, authentic amendments and role-specific applicability. No classification of Flie as high-risk is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-02","evidenceIds":["e2","e3","e4"],"note":"Latest start among the parts the rule needs. Article 49(2) concerns systems that the provider considers not high-risk under Article 6(3), and Article 6 applies to Annex III systems only from 2 December 2027 (Article 113, as changed by Regulation (EU) 2026/1744). Article 49 itself is in Chapter III, Section 5, which falls under the general application date of 2 August 2026; whether it already has effect before 2 December 2027 is not settled in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a33e45bd-bd6d-44dd-9267-750e607f9105

- inputSha256: `9da0e72fcf4195f690def051ace69a8772292005428801c9f38e61f85caa5499`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-b900341a13885d6cf72fabab (context), eu-ai-act-regulation-2024-1689/p-8c8d8f6790acb369c67243e9 (cited), eu-ai-act-regulation-2024-1689/p-ba4b2e26fc3a9074923d25ce (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a33e45bd-bd6d-44dd-9267-750e607f9105","kind":"obligation","title":"High-risk AI supply chain written agreement","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-8c8d8f6790acb369c67243e9","quote":"De aanbieder van een AI-systeem met een hoog risico en de derde partij die een AI-systeem, een AI-model, instrumenten, diensten, onderdelen of processen levert die worden gebruikt of geïntegreerd in een AI-systeem met een hoog risico, preciseren in een schriftelijke overeenkomst de nodige informatie, capaciteiten, technische toegang en andere bijstand, op basis van de algemeen erkende stand van de techniek, om de aanbieder van het AI-systeem met een hoog risico in staat te stellen volledig te voldoen aan de verplichtingen van deze verordening. Dit lid is niet van toepassing op derden die andere instrumenten, diensten, processen of onderdelen dan AI-modellen voor algemene doeleinden onder een kosteloze en opensource licentie toegankelijk maken voor het publiek."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"High-risk AI system provider and third-party suppliers of integrated inputs.","evidenceIds":["e1"]},"action":{"text":"Specify necessary information, capabilities, technical access and assistance in a written agreement to enable the provider to comply.","evidenceIds":["e1"]},"exceptions":[{"text":"Third parties making tools, services, processes or components other than general-purpose AI models publicly available under a free and open-source licence are excluded from this paragraph.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions before applying.","Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4"],"note":"Future rule. Article 25 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac1b2c4f-2892-4c80-a69b-38dc392ce8d1

- inputSha256: `c07271de9efa90d5de769ad5fed7ac05270c1e8bc504fcb566ef65126a8317fb`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-719d45e30cefe37736a8ab6f (context), eu-ai-act-regulation-2024-1689/p-258688cd1d4c680f9b26d004 (cited), eu-ai-act-regulation-2024-1689/p-47bee2b7107ca9cea49bfb56 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac1b2c4f-2892-4c80-a69b-38dc392ce8d1","kind":"obligation","title":"AI Act source-code access only on reasoned request and cumulative conditions","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-258688cd1d4c680f9b26d004","quote":"Markttoezichtautoriteiten wordt toegang tot de broncode van het AI-systeem met een hoog risico verleend op een met redenen omkleed verzoek en uitsluitend als aan beide onderstaande voorwaarden wordt voldaan:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-258688cd1d4c680f9b26d004","quote":"toegang tot de broncode is noodzakelijk om te beoordelen of een AI-systeem met een hoog risico overeenstemt met de voorschriften van afdeling 2 van hoofdstuk III, en"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-258688cd1d4c680f9b26d004","quote":"de test- of auditprocedures en verificaties op basis van de door de aanbieder verstrekte gegevens en documentatie zijn uitgeput of ontoereikend gebleken."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Providers and market surveillance authorities concerning high-risk AI systems.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Grant source-code access on a reasoned request only when both specified conditions are met.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Source-code access is necessary to assess compliance with Chapter III section 2.","evidenceIds":["e1","e2","e3"]},{"text":"Testing, auditing and verification based on supplied data and documentation have been exhausted or proved inadequate.","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. For the sectoral authority, consult the derogation in Article 74(3), second subparagraph. No classification of Flie is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e4","e5","e6","e7"],"note":"Latest start among the parts the rule needs. Article 74(13) of Regulation (EU) 2024/1689 (AI Act) is in Chapter IX, which falls under the general application date of 2 August 2026. It concerns high-risk systems, and the classification and requirements of Chapter III, Sections 1 to 3, apply only from 2 December 2027 (Annex III) and 2 August 2028 (Article 6(1) and Annex I) under Article 113, as changed by Regulation (EU) 2026/1744. From 2 August 2028 the rule applies to every group in the record. It applies earlier to Annex III systems, and whether it already has effect between 2 August 2026 and 2 December 2027 is not settled in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-ai-act-regulation-2024-1689 p-ba4b2e26fc3a9074923d25ce (cited by lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4, lk-a33e45bd-bd6d-44dd-9267-750e607f9105)

```text
Artikel 26
Verplichtingen van gebruiksverantwoordelijken van AI-systemen met een hoog risico
1.
Gebruiksverantwoordelijken van AI-systemen met een hoog risico nemen passende technische en organisatorische maatregelen om te waarborgen dat zij dergelijke systemen gebruiken in overeenstemming met de gebruiksaanwijzingen die bij de systemen zijn gevoegd, op grond van de leden 3 en 6.
2.
Gebruiksverantwoordelijken dragen het menselijk toezicht op aan natuurlijke personen die over de nodige bekwaamheid, opleiding en autoriteit beschikken en de nodige ondersteuning krijgen.
3.
De verplichtingen van de leden 1 en 2 doen geen afbreuk aan andere verplichtingen van gebruiksverantwoordelijken op grond van het Unie- of nationaal recht en aan de vrijheid van gebruiksverantwoordelijken om hun eigen middelen en activiteiten te organiseren voor de uitvoering van de maatregelen inzake menselijk toezicht zoals aangegeven door de aanbieder.
4.
Onverminderd de leden 1 en 2 zorgt de gebruiksverantwoordelijke, voor zover hij controle heeft over de inputdata, ervoor dat de inputdata relevant en voldoende representatief zijn voor het beoogde doel van het AI-systeem met een hoog risico.
5.
Gebruiksverantwoordelijken monitoren de werking van het AI-systeem met een hoog risico op basis van de gebruiksaanwijzingen en stellen in voorkomend geval de aanbieders in kennis overeenkomstig artikel 72. Wanneer gebruiksverantwoordelijken redenen hebben om aan te nemen dat het gebruik overeenkomstig de gebruiksaanwijzingen ertoe kan leiden dat dat AI-systeem een risico vormt in de zin van artikel 79, lid 1, stellen zij de aanbieder of distributeur en de betreffende markttoezichtautoriteit hiervan zonder onnodige vertraging in kennis en onderbreken zij het gebruik van dat systeem. Wanneer gebruiksverantwoordelijke een ernstig incident vaststellen, stellen zij ook onmiddellijk eerst de aanbieder hiervan in kennis, en vervolgens de importeur of distributeur en de betreffende markttoezichtautoriteiten van dat incident. Wanneer de gebruiksverantwoordelijke de aanbieder niet kan bereiken, is artikel 73 mutatis mutandis van toepassing. Deze verplichting geldt niet voor gevoelige operationele gegevens van gebruiksverantwoordelijke van AI-systemen die de hoedanigheid van rechtshandhavingsinstanties hebben.
Voor gebruiksverantwoordelijke die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het Unierecht inzake financiële diensten, wordt de monitoringsverplichting overeenkomstig de eerste alinea geacht te zijn vervuld door te voldoen aan de regels inzake interne governance, regelingen of processen en -mechanismen uit hoofde van het desbetreffende recht inzake financiële diensten.
6.
Gebruiksverantwoordelijken van AI-systemen met een hoog risico bewaren de logs die automatisch worden gegenereerd door dat AI-systeem met een hoog risico voor zover dergelijke logs onder hun controle vallen gedurende een periode die passend is voor het beoogde doel van het AI-systeem met een hoog risico, of ten minste zes maanden, tenzij anders is bepaald in het toepasselijke Unie- of nationaal recht, meer in het bijzonder het Unierecht over de bescherming van persoonsgegevens.
Gebruiksverantwoordelijken die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het Unierecht inzake financiële diensten, bewaren de logs als onderdeel van de documentatie die bewaard wordt krachtens het desbetreffende Unierecht inzake financiële diensten.
7.
Voordat een AI-systeem met een hoog risico op de werkplek in gebruik wordt gesteld of wordt gebruikt, delen gebruiksverantwoordelijken die werkgever zijn werknemersvertegenwoordigers en de betrokken werknemers mee dat zij zullen worden onderworpen aan het gebruik van het AI-systeem met een hoog risico. Deze informatie wordt, indien van toepassing, verstrekt in overeenstemming met de in het Unie- en nationaal recht vastgelegde regels en procedures en de praktijk inzake informatie van werknemers en hun vertegenwoordigers.
8.
Gebruiksverantwoordelijken van AI-systemen met een hoog risico die de hoedanigheid van overheidsinstanties of instellingen, organen of instanties van de Unie hebben, leven de in artikel 49 bedoelde registratieverplichtingen na. Wanneer deze gebruiksverantwoordelijke vaststellen dat het AI-systeem met een hoog risico dat zij voornemens zijn te gebruiken niet in de in artikel 71 bedoelde EU-databank is geregistreerd, gebruiken zij dat systeem niet en stellen zij de aanbieder of de distributeur daarvan in kennis.
```

### eu-ai-act-regulation-2024-1689 p-b50d2def93e06e82b41964b0 (cited by lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4)

```text
9.
Indien van toepassing, gebruiken gebruiksverantwoordelijken van AI-systemen met een hoog risico de informatie die op grond van artikel 13 van deze verordening wordt verstrekt om hun verplichting na te komen om een gegevensbeschermingseffectbeoordeling uit te voeren op grond van artikel 35 van Verordening (EU) 2016/679 of artikel 27 van Richtlijn (EU) 2016/680.
10.
Onverminderd Richtlijn (EU) 2016/680 verzoekt de gebruiksverantwoordelijke van een AI-systeem met een hoog risico voor biometrische identificatie op afstand achteraf in het kader van een onderzoek waarbij gericht wordt gezocht naar een persoon die wordt verdacht van of veroordeeld is voor het plegen van een strafbaar feit, vooraf of zonder onnodige vertraging en uiterlijk 48 uur na het feit, om toestemming van een gerechtelijke instantie of administratieve instantie, van wie de beslissing bindend is en onderworpen is aan rechterlijke toetsing, voor het gebruik van dat systeem, behalve wanneer het wordt gebruikt voor de initiële identificatie van een potentiële verdachte op basis van objectieve en verifieerbare feiten die rechtstreeks verband houden met het strafbare feit. Elk gebruik wordt beperkt tot hetgeen strikt noodzakelijk is voor het onderzoek naar een specifiek strafbaar feit.
Indien de op grond van de eerste alinea verzochte toestemming wordt geweigerd, wordt het gebruik van het systeem voor biometrische identificatie op afstand achteraf dat verband houdt met de verzochte toestemming met onmiddellijke ingang stopgezet en worden de persoonsgegevens die verband houden met het gebruik van het AI-systeem met een hoog risico waarvoor de toestemming is gevraagd, gewist.
Een dergelijk AI-systeem met een hoog risico voor biometrische identificatie op afstand achteraf mag in geen geval op niet-gerichte wijze worden gebruikt voor rechtshandhavingsdoeleinden, zonder enig verband met een strafbaar feit, een strafrechtelijke procedure, een werkelijke en actuele of werkelijke en te verwachten dreiging van een strafbaar feit, of zoektocht naar een specifieke vermiste persoon. Er moet voor worden gezorgd dat rechtshandhavingsinstanties geen enkel besluit met nadelige rechtsgevolgen voor een persoon mogen nemen op basis van uitsluitend de output van dergelijke systemen voor biometrische identificatie op afstand achteraf.
Deze alinea doet geen afbreuk aan artikel 9 van Verordening (EU) 2016/679 en artikel 10 van Richtlijn (EU) 2016/680 voor de verwerking van biometrische gegevens.
Ongeacht het doel of de gebruiksverantwoordelijke wordt elk gebruik van dergelijke AI-systemen met een hoog risico gedocumenteerd in het desbetreffende politiedossier en op verzoek ter beschikking gesteld van de relevante markttoezichtautoriteit en de nationale gegevensbeschermingsautoriteit, met uitzondering van gevoelige operationele gegevens in verband met rechtshandhaving. Deze alinea doet geen afbreuk aan de bij Richtlijn (EU) 2016/680 aan de toezichthoudende autoriteiten verleende bevoegdheden.
Gebruiksverantwoordelijken dienen bij de relevante markttoezichtautoriteiten en de nationale gegevensbeschermingsautoriteiten jaarverslagen in over hun gebruik van systemen voor biometrische identificatie op afstand achteraf, met uitzondering van gevoelige operationele gegevens in verband met rechtshandhaving. De verslagen kunnen worden samengevoegd, zodat ze informatie bevatten over meerdere soorten van inzetten.
De lidstaten kunnen, in overeenstemming met het Unierecht, beperkendere wetgeving invoeren inzake het gebruik van systemen voor biometrische identificatie op afstand achteraf.
11.
Onverminderd artikel 50 van deze verordening informeren gebruiksverantwoordelijken van in bijlage III bedoelde AI-systemen met een hoog risico die beslissingen met betrekking tot natuurlijke personen nemen of helpen nemen, de natuurlijke personen dat het AI-systeem met een hoog risico op hen wordt toegepast. Op AI-systemen met een hoog risico die voor rechtshandhavingsdoeleinden worden gebruikt, is artikel 13 van Richtlijn (EU) 2016/680 van toepassing.
12.
Gebruiksverantwoordelijken werken samen met de relevante bevoegde autoriteiten bij alle door deze autoriteiten genomen maatregelen met betrekking tot een AI-systeem met een hoog risico met het oog op de uitvoering van deze verordening.
```

### eu-ai-act-regulation-2024-1689 p-00337c731c9b9f7c110fa370 (context by lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032)

```text
Artikel 27
Beoordeling van de gevolgen voor de grondrechten van AI-systemen met een hoog risico
1.
Voordat een AI-systeem met een hoog risico als bedoeld in artikel 6, lid 2, in gebruik wordt gesteld, met uitzondering van AI-systemen met een hoog risico die bedoeld zijn om te worden gebruikt op het in punt 2 van bijlage III vermelde gebied, voeren gebruiksverantwoordelijken die publiekrechtelijke organen zijn of particuliere entiteiten zijn die openbare diensten verlenen, en gebruiksverantwoordelijken van AI-systemen met een hoog risico als bedoeld in bijlage III, punt 5, b) en c), een beoordeling uit van de gevolgen voor de grondrechten die het gebruik van een dergelijk systeem kan opleveren. Daartoe voeren gebruiksverantwoordelijken een beoordeling uit die bestaat uit:
a)
een beschrijving van de processen van de gebruiksverantwoordelijke waarbij het AI-systeem met een hoog risico zal worden gebruikt in overeenstemming met het beoogde doel ervan;
b)
een beschrijving van de periode waarbinnen en de frequentie waarmee elk AI-systeem met een hoog risico zal worden gebruikt;
c)
categorieën van natuurlijke personen en groepen die naar verwachting gevolgen zullen ondervinden van het gebruik van het systeem in een specifieke context;
d)
de specifieke risico’s op schade die waarschijnlijk gevolgen zullen hebben voor de op grond van punt c) van dit lid geïdentificeerde categorieën natuurlijke personen of groepen personen, rekening houdend met de door de aanbieder op grond van artikel 13 verstrekte informatie;
e)
een beschrijving van de uitvoering van maatregelen voor menselijk toezicht, overeenkomstig de gebruiksaanwijzing;
f)
de maatregelen die moeten worden genomen wanneer die risico’s zich voordoen, met inbegrip van de regelingen voor interne governance en klachtenregelingen.
2.
De verplichting als neergelegd in lid 1 is van toepassing op het eerste gebruik van een AI-systeem met een hoog risico. De gebruiksverantwoordelijke kan in soortgelijke gevallen gebruik maken van eerder uitgevoerde effectbeoordelingen op het gebied van de grondrechten of bestaande effectbeoordelingen die door de aanbieder zijn uitgevoerd. Indien de gebruiksverantwoordelijke tijdens het gebruik van het AI-systeem met een hoog risico ziet dat een van de in lid 1 vermelde elementen is gewijzigd of niet langer actueel is, neemt de gebruiksverantwoordelijke de nodige maatregelen om de informatie te actualiseren.
3.
Zodra de in lid 1 van dit artikel bedoelde beoordeling is uitgevoerd, stelt de gebruiksverantwoordelijke de markttoezichtautoriteit in kennis van de resultaten ervan, en dient hij als onderdeel van de kennisgeving het in lid 5 van dit artikel bedoelde ingevulde sjabloon in. In het in artikel 46, lid 1, bedoelde geval kunnen gebruiksverantwoordelijken van de verplichting tot kennisgeving worden vrijgesteld.
```

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6, lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-7f7242d5-01bc-45fb-994e-988bf2f2c450, lk-86528e30-034f-40e3-91b6-8ccea68cf8ea, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4, lk-9fe92d7b-bf77-436e-a0cc-695692491875, lk-a33e45bd-bd6d-44dd-9267-750e607f9105, lk-ac1b2c4f-2892-4c80-a69b-38dc392ce8d1)

```text
b)
de lijst van verboden praktijken als vastgelegd in artikel 5, en
c)
de lijst van AI-systemen die aanvullende transparantieverplichtingen met zich meebrengen op grond van artikel 50.
12.
Elke wijziging van deze verordening op grond van lid 10, of relevante gedelegeerde handelingen of uitvoeringshandelingen, die betrekking heeft op sectorale harmonisatie-wetgeving van de Unie zoals vermeld in bijlage I, afdeling B, wordt rekening gehouden met de regelgevingsspecificaties van elke sector, met de bestaande mechanismen voor governance, conformiteitsbeoordeling en handhaving en met de autoriteiten die daarin zijn vastgesteld.
13.
Uiterlijk op 2 augustus 2031 voert de Commissie een beoordeling uit van de handhaving van deze verordening en brengt hierover verslag uit aan het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité, waarbij de eerste jaren van toepassing van deze verordening worden meegenomen. Op basis van de bevindingen gaat dit verslag, indien van toepassing, vergezeld van een voorstel tot wijziging van deze verordening met betrekking tot de handhavingsstructuur en de behoefte aan een agentschap van de Unie om eventueel vastgestelde tekortkomingen op te lossen.
```

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6, lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-7f7242d5-01bc-45fb-994e-988bf2f2c450, lk-86528e30-034f-40e3-91b6-8ccea68cf8ea, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4, lk-9fe92d7b-bf77-436e-a0cc-695692491875, lk-a33e45bd-bd6d-44dd-9267-750e607f9105, lk-ac1b2c4f-2892-4c80-a69b-38dc392ce8d1)

```text
Artikel 113
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 2 augustus 2026.
Evenwel zijn:
▼M1
a)
de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;
▼B
b)
hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;
▼M1
c)
hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:
i)
2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en
ii)
2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;.
▼M1
d)
```

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-643557f0-8266-45f2-9aa4-aea1a8cd4aa6, lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-7f7242d5-01bc-45fb-994e-988bf2f2c450, lk-86528e30-034f-40e3-91b6-8ccea68cf8ea, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4, lk-9fe92d7b-bf77-436e-a0cc-695692491875, lk-a33e45bd-bd6d-44dd-9267-750e607f9105, lk-ac1b2c4f-2892-4c80-a69b-38dc392ce8d1)

```text
de artikelen 102 tot en met 110 van toepassing met ingang van 27 juli 2026.
▼B
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
Lijst van harmonisatiewetgeving van de Unie
Afdeling A — Lijst van harmonisatiewetgeving van de Unie op basis van het nieuwe wetgevingskader
▼M1 —————
▼B
2. Richtlijn 2009/48/EG van het Europees Parlement en de Raad van 18 juni 2009 betreffende de veiligheid van speelgoed (PB L 170 van 30.6.2009, blz. 1)
3. Richtlijn 2013/53/EU van het Europees Parlement en de Raad van 20 november 2013 betreffende pleziervaartuigen en waterscooters en tot intrekking van Richtlijn 94/25/EG (PB L 354 van 28.12.2013, blz. 90)
4. Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251)
5. Richtlijn 2014/34/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake apparaten en beveiligingssystemen bedoeld voor gebruik op plaatsen waar ontploffingsgevaar kan heersen (PB L 96 van 29.3.2014, blz. 309)
6. Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62)
7. Richtlijn 2014/68/EU van het Europees Parlement en de Raad van 15 mei 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van drukapparatuur (PB L 189 van 27.6.2014, blz. 164)
8. Verordening (EU) 2016/424 van het Europees Parlement en de Raad van 9 maart 2016 betreffende kabelbaaninstallaties en tot intrekking van Richtlijn 2000/9/EG (PB L 81 van 31.3.2016, blz. 1)
9. Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51)
10. Verordening (EU) 2016/426 van het Europees Parlement en de Raad van 9 maart 2016 betreffende gasverbrandingstoestellen en tot intrekking van Richtlijn 2009/142/EG (PB L 81 van 31.3.2016, blz. 99)
11. Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1)
12. Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176)
Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie
```

### eu-ai-act-regulation-2024-1689 p-a08e2b4e68504d56169e7821 (context by lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032)

```text
De bevoegde gerechtelijke instantie of onafhankelijke administratieve instantie, waarvan het besluit bindend is verleent de toestemming slechts wanneer zij op basis van objectief bewijs of duidelijke indicaties die aan haar zijn voorgelegd ervan overtuigd is dat het gebruik van het betreffende systeem voor biometrische identificatie op afstand in real time noodzakelijk is voor en evenredig is aan het bereiken van een van de in lid 1, eerste alinea, punt h), gespecificeerde doelstellingen, zoals genoemd in het verzoek en met name beperkt blijft tot wat strikt noodzakelijk is met betrekking tot de periode en de geografische en personele werkingssfeer. Bij haar beslissing over het verzoek houdt die instantie rekening met de in lid 2 bedoelde elementen. Een besluit dat nadelige rechtsgevolgen heeft voor een persoon mag niet uitsluitend worden genomen op basis van de output van het systeem voor biometrische identificatie op afstand in real time.
4.
Onverminderd lid 3 wordt elk gebruik van een systeem voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving gemeld bij de bevoegde markttoezichtautoriteit en de nationale gegevensbeschermingsautoriteit in overeenstemming met de in lid 5 bedoelde nationale regels. Die melding bevat ten minste de in lid 6 bepaalde informatie en bevat geen gevoelige operationele gegevens.
5.
Een lidstaat kan besluiten om te voorzien in de mogelijkheid om volledig of gedeeltelijk toestemming te verlenen voor het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving binnen de grenzen en onder de voorwaarden van lid 1, eerste alinea, punt h), en de leden 2 en 3. De betrokken lidstaten leggen in hun nationale recht de noodzakelijke gedetailleerde regels vast voor het verzoek om en de afgifte en het gebruik van, evenals het toezicht en verslaglegging in verband met, de in lid 3 bedoelde vergunningen. In deze regels wordt ook gespecificeerd voor welke doelstellingen van lid 1, eerste alinea, punt h), en voor welke strafbare feiten als bedoeld in punt h), iii), daarvan de bevoegde autoriteiten deze systemen mogen gebruiken met het oog op de rechtshandhaving. De lidstaten stellen de Commissie uiterlijk dertig dagen na de vaststelling van die regels in kennis. De lidstaten kunnen in overeenstemming met het Unierecht restrictievere wetgeving inzake het gebruik van systemen voor biometrische identificatie op afstand invoeren.
6.
Nationale markttoezichtautoriteiten en nationale gegevensbeschermingsautoriteiten van lidstaten die op grond van lid 4 in kennis zijn gesteld van het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving, dienen bij de Commissie jaarverslagen over dat gebruik in. Daartoe verstrekt de Commissie de lidstaten en de nationale markttoezicht- en gegevensbeschermingsautoriteiten een sjabloon, met informatie over het aantal besluiten dat is genomen door bevoegde gerechtelijke instanties of een onafhankelijke administratieve instantie, waarvan het besluit bindend is overeenkomstig lid 3, alsook het resultaat van die besluiten.
7.
De Commissie publiceert jaarverslagen over het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving, op basis van geaggregeerde gegevens in de lidstaten op basis van de in lid 6 bedoelde jaarverslagen. Die jaarverslagen bevatten geen gevoelige operationele gegevens van de gerelateerde rechtshandhavingsactiviteiten.
8.
Dit artikel doet geen afbreuk aan de verbodsbepalingen die van toepassing zijn wanneer een AI-praktijk een inbreuk vormt op het Unierecht.
HOOFDSTUK III
AI-SYSTEMEN MET EEN HOOG RISICO
AFDELING 1
Classificatie van AI-systemen als AI-systemen met een hoog risico
```

### eu-ai-act-regulation-2024-1689 p-d8a0aac205b4891fba2c60e7 (cited by lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032)

```text
Artikel 6
Classificatieregels voor AI-systemen met een hoog risico
1.
Ongeacht of een AI-systeem los van in de punten a) en b) bedoelde producten in de handel wordt gebracht of in gebruik wordt gesteld, wordt een AI-systeem als AI-systeem met een hoog risico beschouwd wanneer aan beide van de volgende voorwaarden is voldaan:
a)
het AI-systeem is bedoeld om te worden gebruikt als veiligheidscomponent van een product of het AI-systeem is zelf een product dat valt onder de in bijlage I opgenomen harmonisatiewetgeving van de Unie;
b)
voor het product waarvan het AI-systeem de veiligheidscomponent op grond van punt a) vormt of voor het AI-systeem als product zelf moet een conformiteits-beoordeling door een derde partij worden uitgevoerd met het oog op het in de handel brengen of in gebruik stellen van dat product op grond van de in bijlage I opgenomen harmonisatiewetgeving van de Unie.
▼M1
1 bis.
Voor de toepassing van deze verordening, met inbegrip van lid 1 van dit artikel, worden AI-systemen die uitsluitend worden gebruikt voor niet-veiligheidsgerelateerde aspecten van bijstand aan gebruikers, optimalisering van de prestaties, efficiëntie van de dienstverlening, automatisering of gemak of kwaliteitscontrole, niet als veiligheidscomponenten aangemerkt.
1 ter.
Niettegenstaande lid 1 bis worden AI-systemen waarvan het falen of gebrekkig functioneren de gezondheid en veiligheid in gevaar zou brengen, beschouwd als veiligheidscomponenten.
1 quater.
Een product dat uitsluitend vanwege andere risico’s dan risico’s voor de gezondheid en veiligheid, met name risico’s in verband met de verdeling van het radiospectrum of elektromagnetische interferentie die geen gevolgen hebben voor de gezondheid en veiligheid, aan een conformiteitsbeoordeling door een derde partij moet worden onderworpen, wordt niet geacht aan de voorwaarde van lid 1, punt b), te voldoen.
▼B
2.
Naast de in lid 1 bedoelde AI-systemen met een hoog risico worden ook AI-systemen zoals bedoeld in bijlage III als AI-systeem met een hoog risico beschouwd.
3.
In afwijking van lid 2 wordt een in bijlage III bedoeld AI-systeem niet als AI-systeem met een hoog risico beschouwd wanneer het geen significant risico op schade voor de gezondheid, veiligheid of de grondrechten van natuurlijke personen inhoudt, onder meer doordat het de uitkomst van de besluitvorming niet wezenlijk beïnvloedt.
```

### eu-ai-act-regulation-2024-1689 p-7aca8284f01699e612a0c91d (cited by lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032)

```text
De eerste alinea is van toepassing wanneer aan een van de volgende voorwaarden is voldaan:
a)
het AI-systeem is bedoeld om een beperkte procedurele taak uit te voeren;
b)
het AI-systeem is bedoeld om het resultaat van een eerder voltooide menselijke activiteit te verbeteren;
c)
het AI-systeem is bedoeld om besluitvormingspatronen of afwijkingen van eerdere besluitvormingspatronen op te sporen en is niet bedoeld om de eerder voltooide menselijke beoordeling zonder behoorlijke menselijke toetsing te vervangen of te beïnvloeden, of
d)
het AI-systeem is bedoeld om een voorbereidende taak uit te voeren voor een beoordeling die relevant is voor de in bijlage III vermelde gebruiksgevallen.
Niettegenstaande de eerste alinea wordt een in bijlage III bedoeld AI-systeem altijd als een AI-systeem met een hoog risico beschouwd indien het AI-systeem profilering van natuurlijke personen uitvoert.
4.
Een aanbieder die van mening is dat een in bijlage III bedoeld AI-systeem geen hoog risico inhoudt, documenteert zijn beoordeling voordat dat systeem in de handel wordt gebracht of in gebruik wordt gesteld. Die aanbieder is onderworpen aan de registratieverplichting van artikel 49, lid 2. Op verzoek van de nationale bevoegde autoriteiten verstrekt de aanbieder de documentatie van de beoordeling.
5.
De Commissie verstrekt na raadpleging van de Europese raad voor artificiële intelligentie (de „AI-board”) en uiterlijk op 2 februari 2026 richtsnoeren voor de praktische uitvoering van dit artikel in overeenstemming met artikel 96, samen met een uitgebreide lijst van praktische voorbeelden van gebruiksgevallen van AI-systemen met een hoog risico en zonder hoog risico.
6.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om teneinde lid 3, tweede alinea, van dit artikel te wijzigen door nieuwe voorwaarden toe te voegen aan de daarin vastgelegde voorwaarden, of door hen te wijzigen, indien er concrete en betrouwbare bewijzen zijn voor het bestaan van AI-systemen die onder het toepassingsgebied van bijlage III vallen, maar die geen significant risico inhouden op schade voor de gezondheid, veiligheid of grondrechten van natuurlijke personen.
7.
De Commissie stelt overeenkomstig artikel 97 gedelegeerde handelingen vast om lid 3, tweede alinea, van dit artikel te wijzigen door de daarin vastgelegde voorwaarden te schrappen, indien er concrete en betrouwbare aanwijzingen zijn dat dit noodzakelijk is om het in deze verordening bepaalde niveau van bescherming van de gezondheid, de veiligheid en de grondrechten te behouden.
8.
Overeenkomstig de leden 6 en 7 van dit artikel vastgestelde wijzigingen van de in lid 3, tweede alinea, vastgelegde voorwaarden doen geen afbreuk aan het in deze verordening bepaalde algemene niveau van bescherming van de gezondheid, de veiligheid en de grondrechten, en zorgen voor samenhang met de op grond van artikel 7, lid 1, vastgestelde gedelegeerde handelingen en houdenrekening met markt- en technologische ontwikkelingen.
```

### eu-ai-act-regulation-2024-1689 p-20153e11ac2ce5ce0a22e222 (context by lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032)

```text
Artikel 7
Wijzigingen in bijlage III
1.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen tot wijziging van bijlage III door hieraan gebruiksgevallen van AI-systemen met een hoog risico toe te voegen of te wijzigen wanneer aan beide van de volgende voorwaarden is voldaan:
a)
de AI-systemen zijn bedoeld om te worden gebruikt op een van de gebieden als bedoeld in bijlage III;
b)
de AI-systemen vormen een risico op schade voor de gezondheid en veiligheid, of nadelige effecten op de grondrechten, en dat risico is gelijk aan of groter dan het risico op schade of nadelige effecten dat wordt gevormd door de AI-systemen met een hoog risico die reeds zijn opgenomen in bijlage III.
2.
Bij de beoordeling van de voorwaarde van lid 1, punt b), houdt de Commissie rekening met de volgende criteria:
a)
het beoogde doel van het AI-systeem;
b)
de mate waarin een AI-systeem is gebruikt of waarschijnlijk zal worden gebruikt;
c)
de aard van en de hoeveelheid gegevens die het AI-systeem verwerkt en gebruikt, met name of bijzondere categorieën persoonsgegevens worden verwerkt;
d)
de mate waarin het AI-systeem autonoom handelt en de mogelijkheid voor een mens om beslissingen of aanbevelingen die tot schade kunnen leiden terzijde te schuiven;
e)
de mate waarin het gebruik van een AI-systeem reeds schade voor de gezondheid en veiligheid of nadelige effecten op de grondrechten heeft veroorzaakt of aanleiding heeft gegeven tot aanzienlijke zorgen in verband met de waarschijnlijkheid van dergelijke schade of nadelige effecten, zoals aangetoond bijvoorbeeld door verslagen of gedocumenteerde beweringen die zijn ingediend bij de nationale bevoegde autoriteiten of, in voorkomend geval, door andere verslagen;
```

### eu-ai-act-regulation-2024-1689 p-9ec2b25be323a5c69b79e1f6 (cited by lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3)

```text
Artikel 10
Data en datagovernance
▼M1
1.
AI-systemen met een hoog risico die technieken gebruiken die het trainen van AI-modellen met data omvatten, worden ontwikkeld op basis van datasets voor training, validatie en tests die voldoen aan de in de leden 2, 3 en 4 van dit artikel en de in artikel 4 bis, lid 1, bedoelde kwaliteitscriteria, telkens wanneer dergelijke datasets worden gebruikt.
▼B
2.
Datasets voor training, validatie en tests worden onderworpen aan praktijken op het gebied van databeheer die stroken met het beoogde doel van het AI-systeem met een hoog risico. Deze praktijken hebben in het bijzonder betrekking op:
a)
de relevante ontwerpkeuzes;
b)
processen voor dataverzameling en de oorsprong van de data en, in het geval van persoonsgegevens, het oorspronkelijke doel van de dataverzameling;
c)
relevante verwerkingsactiviteiten voor datavoorbereiding, zoals annotatie, labelen, opschoning, actualisatie, verrijking en aggregatie;
d)
het opstellen van aannames, met name met betrekking tot de informatie die de data moeten meten en vertegenwoordigen;
e)
een beoordeling van de beschikbaarheid, kwantiteit en geschiktheid van de datasets die nodig zijn;
f)
een beoordeling met het oog op mogelijke vooringenomenheid die waarschijnlijk gevolgen heeft voor de gezondheid en de veiligheid van personen, nadelige effecten heeft op de grondrechten, of leidt tot discriminatie die op grond van het Unierecht verboden is, vooral wanneer data-outputs invloed hebben op inputs voor toekomstige operaties;
```

### eu-ai-act-regulation-2024-1689 p-1e646a810cbb6185380a119d (cited by lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3)

```text
g)
en passende maatregelen om mogelijke overeenkomstig punt f) vastgestelde vertekeningen op te sporen, te voorkomen en te beperken;
h)
het identificeren van relevante leemten of tekortkomingen in de data die naleving van deze verordening in de weg staan, en de manier waarop deze leemten en tekortkomingen kunnen worden aangepakt.
3.
Datasets voor training, validatie en tests zijn relevant, voldoende representatief, en zoveel mogelijk foutenvrij en volledig met het oog op het beoogde doel. De datasets hebben bovendien de passende statistische kenmerken, onder meer, waar van toepassing, met betrekking tot de personen of groepen personen ten aanzien van wie de AI-systemen met een hoog risico moeten worden gebruikt. Deze kenmerken van de datasets kunnen op het niveau van de afzonderlijke datasets of combinatie daarvan worden verwezenlijkt.
4.
Ten aanzien van datasets wordt, voor zover vereist gezien het beoogde doel hiervan, rekening gehouden met de eigenschappen of elementen die specifiek zijn voor een bepaalde geografische, contextuele, functionele of gedragsomgeving waarin het AI-systeem met een hoog risico moet worden gebruikt.
▼M1 —————
▼M1
6.
Voor de ontwikkeling van AI-systemen met een hoog risico die geen technieken voor de training van AI-modellen gebruiken, zijn de leden 2, 3 en 4 van dit artikel en artikel 4 bis, lid 1, uitsluitend van toepassing op de datasets voor tests.
▼B
```

### eu-ai-act-regulation-2024-1689 p-1c95c6f70291caf1e55973c9 (context by lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
Artikel 11
Technische documentatie
1.
De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd.
▼M1
Die technische documentatie wordt op zodanige wijze opgesteld dat wordt aangetoond dat het AI-systeem met een hoog risico in overeenstemming is met de eisen van deze afdeling en dat nationale bevoegde autoriteiten en aangemelde instanties over de noodzakelijke, op heldere en begrijpelijke wijze gestelde informatie beschikken om de overeenstemming van het AI-systeem met deze voorschriften te kunnen beoordelen. De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken. Daartoe stelt de Commissie een vereenvoudigd formulier voor technische documentatie op dat is afgestemd op de behoeften van kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen. Kmo’s, met inbegrip van start-ups, of kleine midcapondernemingen die ervoor kiezen de in bijlage IV vereiste informatie op vereenvoudigde wijze te verstrekken, gebruiken het in dit lid bedoelde formulier. Aangemelde instanties aanvaarden het formulier met het oog op de conformiteitsbeoordeling.
▼B
2.
Wanneer een AI-systeem met een hoog risico dat verband houdt met een product dat valt onder de in bijlage I, afdeling A, opgenomen harmonisatiewetgeving van de Unie in de handel wordt gebracht of in gebruik wordt gesteld, wordt een enkel technisch document opgesteld dat alle informatie bevat zoals uiteengezet in lid 1, alsook de informatie die vereist is op grond van die rechtshandelingen.
3.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om, waar nodig, bijlage IV te wijzigen om, in het licht van de technische vooruitgang, te waarborgen dat in de technische documentatie alle noodzakelijke informatie wordt verstrekt om de overeenstemming van het systeem met de eisen van deze afdeling te kunnen beoordelen.
```

### eu-ai-act-regulation-2024-1689 p-82ba88da3531e9da3a7030a8 (context by lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
Artikel 15
Nauwkeurigheid, robuustheid en cyberbeveiliging
1.
AI-systemen met een hoog risico worden op zodanige wijze ontworpen en ontwikkeld dat deze een passend niveau van nauwkeurigheid, robuustheid en cyberbeveiliging bieden, alsook consistente prestaties gedurende de levensduur met betrekking tot deze aspecten.
2.
Ter verduidelijking van de technische aspecten van de meting van het passende niveau van nauwkeurigheid en robuustheid als bedoeld in lid 1 en andere relevante prestatiestatistieken, moedigt de Commissie, in samenwerking met relevante belanghebbenden en organisaties, zoals metrologie- en benchmarkingautoriteiten, waar passend, de ontwikkeling van benchmarks en meetmethoden aan.
3.
De niveaus van nauwkeurigheid en de relevante maatstaven voor de nauwkeurigheid van AI-systemen met een hoog risico worden vermeld in de bijbehorende gebruiksaanwijzingen.
4.
AI-systemen met een hoog risico zijn zo goed mogelijk bestand tegen fouten en onregelmatigheden die zich binnen het systeem of de omgeving waarin het systeem wordt gebruikt, kunnen voordoen, met name als gevolg van de interactie ervan met natuurlijke personen of andere systemen. In dat opzicht worden technische en organisatorische maatregelen genomen.
De robuustheid van AI-systemen met een hoog risico kan worden gerealiseerd door middel van technische oplossingen voor redundantie, die plannen voor de back-up of de veiligheid bij defecten kunnen omvatten.
AI-systemen met een hoog risico die blijven leren nadat ze in de handel zijn gebracht of in gebruik zijn gesteld, worden op zodanige wijze ontwikkeld dat het risico op beïnvloeding van toekomstige operaties door gebruik van vertekende outputs als input („feedback loops”) wordt weggenomen of zo veel mogelijk worden beperkt en dat elke dergelijke feedback loop naar behoren wordt aangepakt met behulp van passende beperkende maatregelen.
5.
AI-systemen met een hoog risico zijn bestand tegen pogingen van ongeautoriseerde derden om het gebruik, de outputs of de prestaties ervan te wijzigen door gebruik te maken van de kwetsbaarheden van het systeem.
De technische oplossingen die gericht zijn op het waarborgen van de cyberbeveiliging van AI-systemen met een hoog risico sluiten aan op de relevante omstandigheden en risico’s.
De technische oplossingen voor het aanpakken van AI-specifieke kwetsbaarheden omvatten, waar passend, maatregelen voor het voorkomen, traceren, reageren op, oplossen en beheersen van aanvallen waarmee een poging wordt gedaan tot het manipuleren van de dataset voor de training (de zogenaamde „datavervuiling”), van vooraf getrainde componenten die in de training zijn gebruikt (de zogenaamde „modelvervuiling”), van input die is gecreëerd om fouten van het model te veroorzaken (zogenaamde „vijandige voorbeelden” of „modelontwijking”), van aanvallen om vertrouwelijke gegevens te bemachtigen of van tekortkomingen van het model.
AFDELING 3
Verplichtingen van aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico en andere partijen
```

### eu-ai-act-regulation-2024-1689 p-9c31354c79407ae58bee5cbb (cited by lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
Artikel 16
Verplichtingen van aanbieders van AI-systemen met een hoog risico
Aanbieders van AI-systemen met een hoog risico:
a)
zorgen ervoor dat hun AI-systemen met een hoog risico in overeenstemming zijn met de eisen van afdeling 2;
b)
vermelden op het AI-systeem met een hoog risico of, wanneer dit niet mogelijk is, op de verpakking of in de bij het product gevoegde documentatie, naargelang het geval, hun naam, geregistreerde handelsnaam of geregistreerd merk en hun contactadres;
c)
beschikken over een systeem voor kwaliteitsbeheer dat in overeenstemming is met artikel 17;
d)
bewaren de in artikel 18 bedoelde documentatie;
e)
bewaren de in artikel 19 bedoelde logs die automatisch door hun AI-systemen met een hoog risico zijn gegenereerd, wanneer zij hierover de controle hebben;
f)
zorgen ervoor dat voor het AI-systeem met een hoog risico de desbetreffende in artikel 43 bedoelde conformiteitsbeoordelingsprocedure wordt uitgevoerd voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld;
g)
stellen een EU-conformiteitsverklaring op, in overeenstemming met artikel 47;
h)
brengen de CE-markering aan op het AI-systeem met een hoog risico of, wanneer dit niet mogelijk is, op de verpakking of in de bij het product gevoegde documentatie, om aan te geven dat aan deze verordening is voldaan, overeenkomstig artikel 48;
i)
```

### eu-ai-act-regulation-2024-1689 p-1aaf89203c2be396e0ded12f (context by lk-6c5dc037-b705-427f-8f03-b11022e533e9)

```text
leven de registratieverplichtingen als bedoeld in artikel 49, lid 1, na;
j)
nemen de noodzakelijke corrigerende maatregelen en verstrekken de uit hoofde van artikel 20 vereiste informatie;
k)
tonen op een met redenen omkleed verzoek van een nationale bevoegde autoriteit de overeenstemming aan van het AI-systeem met een hoog risico met de eisen van afdeling 2;
l)
zorgen ervoor dat het AI-systeem met een hoog risico voldoet aan de toegankelijkheidseisen overeenkomstig de Richtlijnen (EU) 2016/2102 en (EU) 2019/882.
```

### eu-ai-act-regulation-2024-1689 p-d2d279a1ace58a9a1f4728e4 (context by lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3)

```text
Bij het vaststellen van de passendste risicobeheersmaatregelen wordt het volgende gewaarborgd:
a)
uitsluiting of beperking van op grond van lid 2 vastgestelde en geëvalueerde risico’s voor zover technisch haalbaar door middel van een adequaat ontwerp en ontwikkeling van het AI-systeem met een hoog risico;
b)
waar passend worden adequate maatregelen voor beperking en controle genomen voor het aanpakken van risico’s die niet kunnen worden uitgesloten;
c)
verstrekking van op grond van artikel 13 vereiste informatie en waar passend opleiding voor gebruiksverantwoordelijken.
Teneinde de risico’s in verband met het gebruik van het AI-systeem met een hoog risico weg te nemen of te beperken, wordt naar behoren aandacht besteed aan de te verwachten technische kennis, ervaring, scholing en opleiding van de gebruiksverantwoordelijke en de vermoedelijke context waarin het systeem dient te worden gebruikt.
6.
AI-systemen met een hoog risico worden getest met het oog op het vaststellen van de passendste en gerichte risicobeheersmaatregelen. De tests zorgen ervoor dat AI-systemen met een hoog risico consistent presteren ten aanzien van het beoogde doel ervan en in overeenstemming zijn met de eisen van deze afdeling.
7.
De testprocedures kunnen onder meer bestaan in testen onder reële omstandigheden overeenkomstig artikel 60.
8.
Het testen van AI-systemen met een hoog risico vindt, zoals passend, in de loop van het ontwikkelingsproces plaats en in ieder geval voordat het systeem in de handel wordt gebracht of in gebruik wordt gesteld. Er wordt getest aan de hand van vooraf vastgestelde beoordelingsmaatstaven en probabilistische drempels die passend zijn voor het beoogde doel van het AI-systeem met een hoog risico.
9.
Bij de uitvoering van het in de leden 1 tot en met 7 bepaalde systeem voor risicobeheer houden aanbieders rekening met de vraag of het beoogde doel van het AI-systeem met een hoog risico waarschijnlijk negatieve gevolgen zal hebben voor personen jonger dan 18 jaar en, in voorkomend geval, voor andere kwetsbare groepen.
10.
Voor aanbieders van AI-systemen met een hoog risico die onderworpen zijn aan eisen met betrekking tot interne risicobeheerprocessen uit hoofde van andere relevante bepalingen van het Unierecht, kunnen de in de leden 1 tot en met 9 bepaalde aspecten deel uitmaken van of gecombineerd worden met de op grond van dat recht vastgestelde risicobeheerprocedures.
```

### eu-ai-act-regulation-2024-1689 p-c974e5fde47e9bc3520e1887 (cited by lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
Artikel 2
Toepassingsgebied
1.
Deze verordening is van toepassing op:
a)
aanbieders die AI-systemen in de Unie in de handel brengen of in gebruik stellen, of AI-modellen voor algemene doeleinden in de handel brengen, ongeacht of deze aanbieders in de Unie of in een derde land zijn gevestigd of er zich bevinden;
b)
gebruiksverantwoordelijken van AI-systemen die in de Unie zijn gevestigd of er zich bevinden;
c)
aanbieders en gebruiksverantwoordelijken van AI-systemen die in een derde land zijn gevestigd of er zich bevinden, indien de output van het AI-systeem in de Unie wordt gebruikt;
d)
importeurs en distributeurs van AI-systemen;
e)
fabrikanten van producten die samen met hun product en onder hun eigen naam of merk een AI-systeem in de handel brengen of in gebruik stellen;
f)
gemachtigden van aanbieders die niet in de Unie gevestigd zijn;
g)
getroffen personen die zich in de Unie bevinden.
▼M1
2.
```

### eu-ai-act-regulation-2024-1689 p-a531c8f2edf4c8d07fe9dfdb (cited by lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie.
▼B
3.
Deze verordening is niet van toepassing op gebieden die buiten het toepassingsgebied van het Unierecht vallen en doet in geen geval afbreuk aan de bevoegdheden van de lidstaten op het gebied van nationale veiligheid, ongeacht het soort entiteit dat door de lidstaten is belast met de uitvoering van taken in verband met die bevoegdheden.
Deze verordening is niet van toepassing op AI-systemen wanneer en in zover die uitsluitend in de handel worden gebracht, in gebruik worden gesteld of, al dan niet gewijzigd, worden gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert.
Deze verordening is niet van toepassing op AI-systemen die niet in de Unie in de handel worden gebracht of in gebruik worden gesteld en waarvan de output in de Unie uitsluitend wordt gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert.
4.
Deze verordening is niet van toepassing op overheidsinstanties in derde landen of internationale organisaties die op grond van lid 1 binnen het toepassingsgebied van deze verordening vallen, wanneer deze instanties of organisaties AI-systemen gebruiken in het kader van internationale samenwerking of overeenkomsten met de Unie of een of meer lidstaten op het gebied van rechtshandhaving en justitie, op voorwaarde dat een dergelijk derde land of internationale organisatie passende waarborgen biedt met betrekking tot de bescherming van de grondrechten en fundamentele vrijheden van natuurlijke personen.
5.
Deze verordening laat de toepassing van de bepalingen inzake de aansprakelijkheid van aanbieders van tussenhandelsdiensten als vastgelegd in hoofdstuk II van Verordening (EU) 2022/2065 onverlet.
6.
Deze verordening is niet van toepassing op AI-systemen of AI-modellen, met inbegrip van hun output, die specifiek zijn ontwikkeld en in gebruik gesteld met wetenschappelijk onderzoek en wetenschappelijke ontwikkeling als enig doel.
▼M1
7.
Het Unierecht inzake de bescherming van persoonsgegevens, de privacy en de vertrouwelijkheid van communicatie is van toepassing op persoonsgegevens die worden verwerkt in verband met de rechten en verplichtingen die in deze verordening zijn vastgelegd. Onverminderd artikel 4 bis en artikel 59 van deze verordening laat deze verordening de Verordeningen (EU) 2016/679 of (EU) 2018/1725, of de Richtlijnen 2002/58/EG of (EU) 2016/680 onverlet.
▼B
8.
Deze verordening is niet van toepassing op onderzoeks-, test- of ontwikkelingsactiviteiten met betrekking tot AI-systemen of AI-modellen voor zij in de handel worden gebracht of in gebruik worden gesteld. Dergelijke activiteiten worden uitgevoerd in overeenstemming met het toepasselijke Unierecht. Testen onder reële omstandigheden vallen niet onder die uitsluiting.
9.
Deze verordening doet geen afbreuk aan de regels die zijn vastgelegd in andere rechtshandelingen van de Unie betreffende consumentenbescherming en productveiligheid.
```

### eu-ai-act-regulation-2024-1689 p-c5514d32db427c235288039b (cited by lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
10.
Deze verordening is niet van toepassing op verplichtingen van gebruiksverantwoordelijken die natuurlijke personen zijn die AI-systemen gebruiken in het kader van een louter persoonlijke niet-professionele activiteit.
11.
Deze verordening belet de Unie of de lidstaten niet om wettelijke of bestuursrechtelijke bepalingen te handhaven of in te voeren die gunstiger zijn voor werknemers wat betreft de bescherming van hun rechten met betrekking tot het gebruik van AI-systemen door werkgevers, of om de toepassing van voor werknemers gunstigere collectieve overeenkomsten aan te moedigen of toe te staan.
12.
Deze verordening is niet van toepassing op AI-systemen die worden vrijgegeven onder vrije en opensource licenties, tenzij zij in de handel worden gebracht of in gebruik worden gesteld als AI-systemen met een hoog risico of als een AI-systeem dat onder artikel 5 of artikel 50 valt.
▼M1
13.
Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:
a)
de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en
b)
een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet.
Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast om deze verordening aan te vullen door de betrokken AI-systemen met een hoog risico, de eisen of verplichtingen die kunnen worden beperkt, de voorwaarden waaronder een dergelijke beperking van toepassing is en de reikwijdte van de beperking nader te bepalen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
Artikel 111
Reeds in de handel gebrachte of in gebruik gestelde AI-systemen
1.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, lid 3, punt a), worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht.
De in deze verordening vastgelegde eisen worden in aanmerking genomen bij de evaluatie van elk volgens de in bijlage X vermelde rechtshandelingen opgezet grootschalig IT-systeem die moet worden uitgevoerd zoals bepaald in die rechtshandelingen en wanneer die rechtshandelingen worden vervangen of gewijzigd.
▼M1
2.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan. In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen.
▼B
3.
Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen.
▼M1
4.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren en vóór 2 augustus 2026 in de handel zijn gebracht, nemen de nodige stappen om uiterlijk op 2 december 2026 aan artikel 50, lid 2, te voldoen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-6c5dc037-b705-427f-8f03-b11022e533e9, lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-873324c6-b57f-4bb5-bbf2-4c8f78196032, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
Artikel 112
Evaluatie en toetsing
1.
De Commissie beoordeelt vanaf de inwerkingtreding van deze verordening en tot het einde van de in artikel 97 vermelde periode van de bevoegdheidsdelegatie eenmaal per jaar of de lijst van bijlage III en de lijst van de verboden AI-praktijken in artikel 5 moeten worden gewijzigd. De Commissie deelt de bevindingen van die beoordeling mee aan het Europees Parlement en de Raad.
2.
Uiterlijk op 2 augustus 2028 en vervolgens om de vier jaar verricht de Commissie een evaluatie en brengt zij verslag uit bij het Europees Parlement en de Raad over het volgende:
a)
de noodzaak om bestaande gebiedsrubrieken uit te breiden of nieuwe gebiedsrubrieken toe te voegen aan bijlage III;
b)
wijzigingen van de lijst van AI-systemen die aanvullende transparantiemaatregelen vereisen krachtens artikel 50;
c)
wijzigingen ter verbetering van de doeltreffendheid van het toezicht- en governancesysteem.
3.
Uiterlijk op 2 augustus 2029 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Het verslag bevat een beoordeling van de structuur van de handhaving en de eventuele noodzaak van een Agentschap van de Unie om vastgestelde tekortkomingen op te lossen. Op basis van de bevindingen gaat dat verslag indien passend vergezeld van een voorstel tot wijziging van deze verordening. De verslagen worden openbaar gemaakt.
4.
In de in lid 2 bedoelde verslagen wordt specifieke aandacht besteed aan het volgende:
a)
de status van de financiële, technische en personele middelen van de nationale bevoegde autoriteiten teneinde de hun krachtens deze verordening toegewezen taken doeltreffend uit te voeren;
b)
de stand van zaken wat betreft sancties, met name administratieve geldboeten als bedoeld in artikel 99, lid 1, die door lidstaten zijn toegepast wegens inbreuken op deze verordening;
```

### eu-ai-act-regulation-2024-1689 p-8c8d8f6790acb369c67243e9 (cited by lk-6d8938bc-ef31-4dbf-8414-93e773ec8bbb, lk-70b58898-5f13-44db-88a4-e6159ccc3de3, lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-9ed323d4-0c3d-4470-bc2c-077c122342b4, lk-a33e45bd-bd6d-44dd-9267-750e607f9105)

```text
het bieden van gerichte technische toegang aan de nieuwe aanbieders, onder meer voor testen en validatie.
Dit lid is niet van toepassing in gevallen waarin de oorspronkelijke aanbieder duidelijk heeft aangegeven dat zijn AI-systeem niet mag worden gewijzigd in een AI-systeem met een hoog risico en derhalve niet onder de verplichting valt om samen te werken met de nieuwe aanbieders en om de documentatie te verstrekken.
▼B
3.
Bij AI-systemen met een hoog risico die veiligheidscomponenten van producten zijn die vallen onder de in bijlage I, afdeling A, genoemde harmonisatiewetgeving van de Unie, wordt de productfabrikant beschouwd als de aanbieder van het AI-systeem met een hoog risico en is hij onderworpen aan de verplichtingen krachtens artikel 16 in een van de volgende situaties:
a)
het AI-systeem met een hoog risico wordt samen met het product onder de naam of het merk van de productfabrikant in de handel gebracht;
b)
het AI-systeem met een hoog risico wordt onder de naam of het merk van de productfabrikant in gebruik gesteld nadat het product in de handel is gebracht.
▼M1
4.
De aanbieder van een AI-systeem met een hoog risico en de derde partij die een AI-systeem, een AI-model, instrumenten, diensten, onderdelen of processen levert die worden gebruikt of geïntegreerd in een AI-systeem met een hoog risico, preciseren in een schriftelijke overeenkomst de nodige informatie, capaciteiten, technische toegang en andere bijstand, op basis van de algemeen erkende stand van de techniek, om de aanbieder van het AI-systeem met een hoog risico in staat te stellen volledig te voldoen aan de verplichtingen van deze verordening. Dit lid is niet van toepassing op derden die andere instrumenten, diensten, processen of onderdelen dan AI-modellen voor algemene doeleinden onder een kosteloze en opensource licentie toegankelijk maken voor het publiek.
▼B
Het AI-bureau kan vrijwillige modelvoorwaarden ontwikkelen en aanbevelen voor contracten tussen aanbieders van AI-systemen met een hoog risico en derden die instrumenten, diensten, componenten of processen leveren die worden gebruikt of geïntegreerd in AI-systemen met een hoog risico. Bij de ontwikkeling van die vrijwillige modelvoorwaarden moet het AI-bureau rekening houden met de contractuele eisen die kunnen gelden in specifieke sectoren of businesscases. De vrijwillige modelvoorwaarden worden gepubliceerd en kosteloos beschikbaar gesteld in een gemakkelijk bruikbaar elektronisch formaat.
5.
De leden 2 en 3 doen geen afbreuk aan de noodzaak om intellectuele-eigendomsrechten, vertrouwelijke bedrijfsinformatie en bedrijfsgeheimen te eerbiedigen en te beschermen overeenkomstig het Unierecht en het nationale recht.
```

### eu-ai-act-regulation-2024-1689 p-c6cc145a980745bb25482c9a (cited by lk-7cd7f37c-b53a-405b-9c08-0466ceaf97e1, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
„AI-systeem”: een op een machine gebaseerd systeem dat is ontworpen om met verschillende niveaus van autonomie te werken en dat na het inzetten ervan aanpassingsvermogen kan vertonen, en dat, voor expliciete of impliciete doelstellingen, uit de ontvangen input afleidt hoe output te genereren zoals voorspellingen, inhoud, aanbevelingen of beslissingen die van invloed kunnen zijn op fysieke of virtuele omgevingen;
2)
„risico”: de combinatie van de kans op schade en de ernst van die schade;
3)
„aanbieder”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem of een AI-model voor algemene doeleinden ontwikkelt of laat ontwikkelen en dat systeem of model in de handel brengt of het AI-systeem in gebruik stelt onder de eigen naam of merk, al dan niet tegen betaling;
4)
„gebruiksverantwoordelijke”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem onder eigen verantwoordelijkheid gebruikt, tenzij het AI-systeem wordt gebruikt in het kader van een persoonlijke niet-beroepsactiviteit;
5)
„gemachtigde”: een natuurlijke of rechtspersoon die zich bevindt of gevestigd is in de Unie die een schriftelijke machtiging heeft gekregen en aanvaard van een aanbieder van een AI-systeem of een AI-model voor algemene doeleinden om namens die aanbieder de verplichtingen en procedures van deze verordening respectievelijk na te komen en uit te voeren;
6)
„importeur”: een natuurlijke of rechtspersoon die zich bevindt of gevestigd is in de Unie die een AI-systeem in de handel brengt dat de naam of het merk van een in een derde land gevestigde natuurlijke of rechtspersoon draagt;
7)
„distributeur”: een andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de aanbieder of de importeur, die een AI-systeem in de Unie op de markt aanbiedt;
8)
„operator”: een aanbieder, productfabrikant, gebruiksverantwoordelijke, gemachtigde, importeur of distributeur;
9)
```

### eu-ai-act-regulation-2024-1689 p-7a4221d1523b449dd173904c (context by lk-7f7242d5-01bc-45fb-994e-988bf2f2c450, lk-9fe92d7b-bf77-436e-a0cc-695692491875)

```text
Artikel 48
CE-markering
1.
De CE-markering is onderworpen aan de algemene beginselen die zijn neergelegd in artikel 30 van Verordening (EG) nr. 765/2008.
2.
Voor digitaal aangeboden AI-systemen met een hoog risico wordt alleen een digitale CE-markering gebruikt als deze gemakkelijk toegankelijk is via de interface waarmee toegang wordt verkregen tot dat systeem of via een gemakkelijk toegankelijke machineleesbare code of andere elektronische middelen.
3.
De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op AI-systemen met een hoog risico aangebracht. Wanneer dit gezien de aard van het AI-systeem met een hoog risico niet mogelijk of niet gerechtvaardigd is, wordt de markering naargelang het geval op de verpakking of in de begeleidende documenten aangebracht.
4.
Indien van toepassing, wordt de CE-markering gevolgd door het identificatienummer van de aangemelde instantie die verantwoordelijk is voor de in artikel 43 beschreven conformiteitsbeoordelingsprocedures. Het identificatienummer van de aangemelde instantie wordt aangebracht door die instantie zelf dan wel overeenkomstig haar instructies door de aanbieder of door diens gemachtigde. Het identificatienummer wordt ook vermeld in reclamemateriaal waarin staat dat een AI-systeem met een hoog risico aan de eisen voor de CE-markering voldoet.
5.
Indien AI-systemen met een hoog risico onder andere Uniewetgeving vallen die ook betrekking heeft op het aanbrengen van de CE-markering, vermeldt de CE-markering dat de AI-systemen met een hoog risico tevens aan de voorschriften van die andere wetgeving voldoen.
```

### eu-ai-act-regulation-2024-1689 p-4610159d3ebe1733394d90a7 (cited by lk-7f7242d5-01bc-45fb-994e-988bf2f2c450, lk-9fe92d7b-bf77-436e-a0cc-695692491875)

```text
Artikel 49
Registratie
1.
Alvorens een in bijlage III vermeld AI-systeem met een hoog risico, met uitzondering van de in punt 2 van bijlage III vermelde AI-systemen met een hoog risico, in de handel te brengen of in gebruik te stellen, registreert de aanbieder of in voorkomend geval de gemachtigde zichzelf en zijn systeem in de in artikel 71 bedoelde EU-databank.
2.
Alvorens een AI-systeem in de handel te brengen of in gebruik te stellen dat naar oordeel van de aanbieder geen hoog risico inhoudt volgens artikel 6, lid 3, registreert die aanbieder of in voorkomend geval de gemachtigde zichzelf en dat systeem in de in artikel 71 bedoelde EU-databank.
3.
Alvorens een in bijlage III vermeld AI-systeem met een hoog risico in gebruik te stellen of te gebruiken, met uitzondering van de in punt 2 van bijlage III vermelde AI-systemen met een hoog risico, registreren gebruiksverantwoordelijken die overheidsinstanties, instellingen, organen of instanties van de Unie, of personen die namens hen optreden, zichzelf en selecteren zij het systeem en registreren zij het gebruik ervan in de in artikel 71 bedoelde EU-databank.
4.
Voor AI-systemen met een hoog risico als bedoeld in de punten 1, 6 en 7 van bijlage III, op het gebied van rechtshandhaving, migratie, asiel en grenstoezichtsbeheer, vindt de in de leden 1, 2 en 3 van dit artikel bedoelde registratie plaats in een beveiligd niet-openbaar gedeelte van de in artikel 71 bedoelde EU-databank en bevat deze alleen de volgende informatie, voor zover van toepassing, als bedoeld in:
a)
afdeling A, punten 1 tot en met 10, van bijlage VIII, met uitzondering van punten 6, 8 en 9;
b)
afdeling B, punten 1 tot en met 5, en punten 8 en 9 van bijlage VIII;
c)
afdeling C, punten 1, 2 en 3, van bijlage VIII;
d)
de punten 1, 2, 3 en 5 van bijlage IX.
Alleen de Commissie en de in artikel 74, lid 8, bedoelde nationale autoriteiten hebben toegang tot de respectieve in de eerste alinea van dit lid vermelde beperkt toegankelijke gedeelten van de EU-databank.
5.
```

### eu-ai-act-regulation-2024-1689 p-d1598328f41fd4dd23bbbe33 (context by lk-7f7242d5-01bc-45fb-994e-988bf2f2c450, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06, lk-9fe92d7b-bf77-436e-a0cc-695692491875)

```text
AI-systemen met een hoog risico als bedoeld in punt 2 van bijlage III worden op nationaal niveau geregistreerd.
HOOFDSTUK IV
TRANSPARANTIEVERPLICHTINGEN VOOR AANBIEDERS EN GEBRUIKSVERANTWOORDELIJKEN VAN BEPAALDE AI-SYSTEMEN
```

### eu-ai-act-regulation-2024-1689 p-b9e53df5285f5a68bf6e9da3 (context by lk-86528e30-034f-40e3-91b6-8ccea68cf8ea)

```text
b)
alle in lid 1 vervatte voorwaarden en waarborgen worden toegepast.
Dit lid schept geen verplichting om dergelijke vooringenomenheid op te sporen en te corrigeren.
▼B
HOOFDSTUK II
VERBODEN AI-PRAKTIJKEN
```

### eu-ai-act-regulation-2024-1689 p-986d5b3c00a1ccb5f2c614c3 (cited by lk-86528e30-034f-40e3-91b6-8ccea68cf8ea)

```text
Artikel 5
Verboden AI-praktijken
1.
De volgende AI-praktijken zijn verboden:
a)
het in de handel brengen, het in gebruik stellen of het gebruiken van een AI-systeem dat subliminale technieken waarvan personen zich niet bewust zijn of doelbewust manipulatieve of misleidende technieken gebruikt, met als doel of effect het gedrag van personen of een groep personen wezenlijk te verstoren door hun vermogen om een geïnformeerd besluit te nemen merkbaar te belemmeren, waardoor zij een besluit nemen dat zij anders niet hadden genomen, op een wijze die ertoe leidt of er redelijkerwijs waarschijnlijk toe zal leiden dat deze of andere personen, of een groep personen, aanzienlijke schade oplopen;
b)
het in de handel brengen, het in gebruik stellen of het gebruiken van een AI-systeem dat gebruikmaakt van de kwetsbaarheden van een natuurlijke persoon of specifieke groep personen als gevolg van hun leeftijd, handicap of een specifieke sociale of economische omstandigheid, met als doel of met als gevolg het gedrag van die persoon of personen die tot deze groep behoren, wezenlijk te verstoren op een wijze die ertoe leidt of waarvan redelijkerwijze te verwachten is dat deze ertoe zal leiden dat deze of andere personen aanzienlijke schade oplopen;
▼M1
b bis)
het in de handel brengen, het in gebruik stellen of het gebruiken van een AI-systeem dat realistische beelden, video’s, audio of soortgelijk materiaal genereert of manipuleert van de intieme delen van een identificeerbare natuurlijke persoon, of van een identificeerbare natuurlijke persoon die expliciete seksuele gedragingen verricht, zonder de vrijelijk gegeven, specifieke, geïnformeerde, ondubbelzinnige en uitdrukkelijke toestemming van die persoon voor die generatie of manipulatie;
b ter)
het in de handel brengen, in gebruik stellen of gebruiken van een AI-systeem dat materiaal of een voorstelling genereert of manipuleert in de zin van artikel 2, punten c) en e), van Richtlijn 2011/93/EU, behalve wanneer krachtens het nationale recht een „wederrechtelijke” verdediging van toepassing is;
▼B
c)
het in de handel brengen, het in gebruik stellen of het gebruiken van AI-systemen voor de evaluatie of classificatie van natuurlijke personen of groepen personen gedurende een bepaalde periode op basis van hun sociale gedrag of bekende, afgeleide of voorspelde persoonlijke of persoonlijkheidskenmerken, waarbij de sociale score een of beide van de volgende gevolgen heeft:
i)
de nadelige of ongunstige behandeling van bepaalde natuurlijke personen of groepen personen in een sociale context die geen verband houdt met de context waarin de data oorspronkelijk werden gegenereerd of verzameld;
ii)
de nadelige of ongunstige behandeling van bepaalde natuurlijke personen of groepen personen die ongerechtvaardigd of onevenredig met hun sociale gedrag of de ernst hiervan is;
```

### eu-ai-act-regulation-2024-1689 p-1cfbacdaedf6038df26a7167 (context by lk-86528e30-034f-40e3-91b6-8ccea68cf8ea)

```text
d)
het in de handel brengen, het voor dit specifieke doel in gebruik stellen of het gebruiken van een AI-systeem voor risicobeoordelingen van natuurlijke personen om het risico dat een natuurlijke persoon een strafbaar feit pleegt te beoordelen of te voorspellen, uitsluitend op basis van de profilering van een natuurlijke persoon of op basis van de beoordeling van diens persoonlijkheidseigenschappen en -kenmerken; dit verbod geldt niet voor AI-systemen die worden gebruikt ter ondersteuning van de menselijke beoordeling van de betrokkenheid van een persoon bij een criminele activiteit, die reeds op rechtstreeks met de criminele activiteit verband houdende objectieve en verifieerbare feiten is gebaseerd;
e)
het in de handel brengen, het voor dit specifieke doel in gebruik stellen of het gebruiken van AI-systemen die databanken voor gezichtsherkenning aanleggen of aanvullen door ongerichte scraping van gezichtsafbeeldingen van internet of CCTV-beelden;
f)
het in de handel brengen, het voor dit specifieke doel in gebruik stellen of het gebruiken van AI-systemen om emoties van een natuurlijke persoon op de werkplek en in het onderwijs uit af te leiden, behalve wanneer het gebruik van het AI-systeem is bedoeld om uit medische of veiligheidsoverwegingen te worden ingevoerd of in de handel te worden gebracht;
g)
het in de handel brengen, het voor dit specifieke doel in gebruik stellen of het gebruiken van systemen voor biometrische categorisering die natuurlijke personen individueel in categorieën indelen op basis van biometrische gegevens om hun ras, politieke opvattingen, lidmaatschap van een vakbond, religieuze of levensbeschouwelijke overtuigingen, seksleven of seksuele gerichtheid af te leiden; dit verbod geldt niet voor het labelen of filteren van rechtmatig verkregen biometrische datasets, zoals afbeeldingen, op basis van biometrische gegevens of categorisering van biometrische gegevens op het gebied van rechtshandhaving;
h)
het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving, tenzij en voor zover een dergelijk gebruik strikt noodzakelijk is voor een van de volgende doelstellingen:
i)
het gericht zoeken naar specifieke slachtoffers van ontvoering, mensenhandel of seksuele uitbuiting van mensen, alsook het zoeken naar vermiste personen;
ii)
het voorkomen van een specifieke, aanzienlijke en imminente dreiging voor het leven of de fysieke veiligheid van natuurlijke personen of een reële en actuele of reële en voorspelbare dreiging van een terroristische aanslag;
iii)
de lokalisatie of identificatie van een persoon die ervan wordt verdacht een strafbaar feit te hebben gepleegd, ten behoeve van een strafrechtelijk onderzoek of vervolging of tenuitvoerlegging van een straf voor in bijlage II genoemde strafbare feiten waarop in de betrokken lidstaat een vrijheidsstraf of een tot vrijheidsbeneming strekkende maatregel staat met een maximumduur van ten minste vier jaar.
Punt h) van de eerste alinea doet geen afbreuk aan artikel 9 van Verordening (EU) 2016/679 voor de verwerking van biometrische gegevens voor andere doeleinden dan rechtshandhaving.
▼M1
1 bis.
Voor de toepassing van lid 1, eerste alinea, punten b bis) en b ter), is:
```

### eu-ai-act-regulation-2024-1689 p-ae321e69025d5cc91ee3d826 (cited by lk-873324c6-b57f-4bb5-bbf2-4c8f78196032)

```text
▼M1
4.
Indien een van de in dit artikel vastgelegde verplichtingen reeds is nagekomen door de gegevensbeschermingseffectbeoordeling die is uitgevoerd op grond van artikel 35 van Verordening (EU) 2016/679 of artikel 27 van Richtlijn (EU) 2016/680, kan de gebruiksverantwoordelijke, bij het uitvoeren van de in lid 1 van dit artikel bedoelde effectbeoordeling op het gebied van de grondrechten, kruisverwijzingen naar de desbetreffende delen van die gegevensbeschermingseffectbeoordeling, dan wel relevante delen daarvan opnemen in de effectbeoordeling op het gebied van de grondrechten.
5.
Het AI-bureau ontwikkelt een model voor een vragenlijst, onder meer via een geautomatiseerd instrument, om gebruiksverantwoordelijken te helpen hun verplichtingen uit hoofde van dit artikel op vereenvoudigde wijze na te komen. Dit model biedt gebruiksverantwoordelijken in voorkomend geval de mogelijkheid om kruisverwijzingen naar de desbetreffende delen van de gegevensbeschermingseffectbeoordeling, dan wel relevante delen daarvan, op te nemen in de effectbeoordeling op het gebied van de grondrechten op grond van lid 4.
▼B
AFDELING 4
Aanmeldende autoriteiten en aangemelde instanties
```

### eu-ai-act-regulation-2024-1689 p-8626d14396ff64b24c30c090 (context by lk-873324c6-b57f-4bb5-bbf2-4c8f78196032)

```text
Artikel 28
Aanmeldende autoriteiten
1.
Elke lidstaat wijst ten minste één aanmeldende autoriteit aan of richt een aanmeldende autoriteit op die verantwoordelijk is voor het opzetten en uitvoeren van de nodige procedures voor de beoordeling, aanwijzing en aanmelding van conformiteitsbeoordelingsinstanties en voor het toezicht erop. Deze procedures worden ontwikkeld in samenwerking tussen de aanmeldende autoriteiten van alle lidstaten.
2.
De lidstaten kunnen besluiten de beoordeling en het toezicht als bedoeld in lid 1 overeenkomstig Verordening (EG) nr. 765/2008 te laten uitvoeren door een nationale accreditatie-instantie in de zin van die verordening.
3.
Aanmeldende autoriteiten worden zodanig opgericht en georganiseerd en functioneren zodanig dat zich geen belangenconflicten met conformiteitsbeoordelingsinstanties voordoen en dat de objectiviteit en onpartijdigheid van hun activiteiten gewaarborgd zijn.
4.
Aanmeldende autoriteiten worden zodanig georganiseerd dat besluiten in verband met de aanmelding van conformiteitsbeoordelingsinstanties worden genomen door bekwame personen die niet de beoordeling van die instanties hebben verricht.
5.
Aanmeldende autoriteiten bieden of verrichten geen activiteiten die worden uitgevoerd door conformiteitsbeoordelingsinstanties en verlenen geen adviezen op commerciële of concurrentiële basis.
6.
Aanmeldende autoriteiten waarborgen dat de door hen verkregen informatie overeenkomstig artikel 78 vertrouwelijk wordt behandeld.
7.
Aanmeldende autoriteiten beschikken over een toereikend aantal bekwame personeelsleden om hun taken naar behoren uit te voeren. Bekwame personeelsleden beschikken, indien van toepassing, over de nodige deskundigheid voor hun functies op gebieden als informatietechnologie, AI en recht, met inbegrip van het toezicht op de grondrechten.
▼M1
8.
De uit hoofde van deze verordening aanmeldende autoriteiten, die verantwoordelijk zijn voor AI-systemen die onder de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie vallen, zorgen ervoor dat een conformiteitsbeoordelingsinstantie die een aanvraag tot aanwijzing indient op grond van zowel deze verordening als de in afdeling A van bijlage I bedoelde harmonisatiewetgeving van de Unie, de mogelijkheid krijgt om één enkele aanvraag in te dienen en een procedure voor één uniforme beoordeling ondergaat om te worden aangewezen uit hoofde van deze verordening en de in afdeling A van bijlage I bedoelde harmonisatiewetgeving van de Unie, indien de relevante harmonisatiewetgeving van de Unie voorziet in een dergelijke procedure voor één enkele aanvraag en één uniforme beoordeling. Daartoe werken de op grond van deze verordening aangewezen aanmeldende autoriteiten en de op grond van de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie aangewezen autoriteiten samen bij hun beoordelingen.
De in dit lid bedoelde procedure voor één enkele aanvraag en één uniforme beoordeling wordt ook ter beschikking gesteld aan aangemelde instanties die reeds uit hoofde van de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie zijn aangewezen, wanneer die aangemelde instanties uit hoofde van deze verordening een aanvraag voor aanwijzing indienen, mits de relevante harmonisatiewetgeving van de Unie in een dergelijke procedure voorziet.
```

### eu-ai-act-regulation-2024-1689 p-f07ed3fdc290e2c8ed5ad87b (context by lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0)

```text
Artikel 17
Systeem voor kwaliteitsbeheer
1.
Aanbieders van AI-systemen met een hoog risico voorzien in een systeem voor kwaliteitsbeheer dat de naleving van deze verordening waarborgt. Dit systeem wordt op systematische en ordelijke wijze gedocumenteerd in de vorm van schriftelijke beleidslijnen, procedures en instructies en omvat ten minste de volgende aspecten:
a)
een strategie voor de naleving van de regelgeving, inclusief de naleving van de conformiteitsbeoordelingsprocedures en de procedures voor het beheer van de wijzigingen van het AI-systeem met een hoog risico;
b)
technieken, procedures en systematische maatregelen die moeten worden toegepast voor het ontwerp, de controle van het ontwerp en de verificatie van het ontwerp van het AI-systeem met een hoog risico;
c)
technieken, procedures en systematische maatregelen die moeten worden toegepast voor de ontwikkeling, de kwaliteitscontrole en de kwaliteitsborging van het AI-systeem met een hoog risico;
d)
procedures voor het inspecteren, testen en valideren die vóór, tijdens en na de ontwikkeling van het AI-systeem met een hoog risico moeten worden uitgevoerd en de regelmaat waarmee zij moeten worden uitgevoerd;
e)
technische specificaties, met inbegrip van normen, die moeten worden toegepast en, wanneer de relevante geharmoniseerde normen niet volledig worden toegepast of geen betrekking hebben op alle relevante eisen van afdeling 2, de middelen die worden gebruikt om ervoor te zorgen dat het AI-systeem met een hoog risico in overeenstemming is met deze eisen;
f)
systemen en procedures voor databeheer, met inbegrip van dataverwerving, -verzameling, -analyse, -labeling, -opslag, -zuivering, -aggregatie en -behoud en datamining en eventuele andere operaties met betrekking tot de data die worden uitgevoerd voorafgaand aan en met het oog op het in de handel brengen of in gebruik stellen van AI-systemen met een hoog risico;
g)
het systeem voor risicobeheer zoals bedoeld in artikel 9;
h)
het opzetten, toepassen en onderhouden van een systeem voor monitoring na het in de handel brengen, overeenkomstig artikel 72;
```

### eu-ai-act-regulation-2024-1689 p-accce67ba9f052c8780ac4f1 (cited by lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0)

```text
i)
procedures in verband met het melden van een ernstig incident in overeenstemming met artikel 73;
j)
de communicatie met nationale bevoegde autoriteiten, andere relevante autoriteiten, met inbegrip van autoriteiten die de toegang tot data verlenen of ondersteunen, aangemelde instanties, andere operatoren, klanten of andere belanghebbenden;
k)
systemen en procedures voor de registratie van alle relevante documentatie en informatie;
l)
het beheer van hulpmiddelen, met inbegrip van maatregelen in verband met de voorzieningszekerheid;
m)
een kader voor de verantwoording, waarin de verantwoordelijkheden van het management en ander personeel uiteen worden gezet met betrekking tot alle aspecten van dit lid.
▼M1
2.
De uitvoering van de in lid 1 bedoelde aspecten is evenredig aan de omvang van de organisatie van de aanbieder, met name als de aanbieder een kmo is, met inbegrip van een start-up, of een kleine midcaponderneming. Aanbieders voldoen hoe dan ook aan de striktheid en het beschermingsniveau die nodig zijn om te garanderen dat hun AI-systemen met een hoog risico aan deze verordening voldoen.
▼B
3.
Aanbieders van AI-systemen met een hoog risico die onderworpen zijn aan verplichtingen met betrekking tot kwaliteitsbeheersystemen of een gelijkwaardige functie uit hoofde van het desbetreffende sectorale Unierecht, kunnen de in lid 1 genoemde aspecten opnemen als onderdeel van de op grond van dat recht vastgestelde kwaliteitsbeheersystemen.
4.
Voor aanbieders die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het desbetreffende Unierecht inzake financiële diensten, wordt met uitzondering van lid 1, punten g), h) en i), van dit artikel de verplichting een systeem voor kwaliteitsbeheer in te voeren geacht te zijn vervuld door te voldoen aan de regels inzake interne governance, regelingen of processen uit hoofde van het desbetreffende Unierecht inzake financiële diensten. Daartoe wordt rekening gehouden met eventuele geharmoniseerde normen als bedoeld in artikel 40.
```

### eu-ai-act-regulation-2024-1689 p-e1d4c65904881baeaa2683e4 (context by lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0)

```text
Artikel 18
Bewaring van documentatie
1.
De aanbieder houdt gedurende een periode van tien jaar nadat het AI-systeem met een hoog risico in de handel is gebracht of in gebruik is gesteld de volgende elementen ter beschikking van de nationale bevoegde autoriteiten:
a)
de technische documentatie als bedoeld in artikel 11;
b)
de documentatie betreffende het in artikel 17 bedoelde systeem voor kwaliteitsbeheer;
c)
in voorkomend geval de documentatie betreffende de door aangemelde instanties goedgekeurde wijzigingen;
d)
in voorkomend geval de besluiten en andere documenten die door de aangemelde instanties zijn afgegeven;
e)
de EU-conformiteitsverklaring als bedoeld in artikel 47.
2.
Elke lidstaat stelt de voorwaarden vast waaronder de in lid 1 bedoelde documentatie gedurende de in dat lid genoemde periode ter beschikking van de nationale bevoegde autoriteiten blijft voor de gevallen waarin een aanbieder of zijn op zijn grondgebied gevestigde gemachtigde failliet gaat of zijn activiteiten vóór het verstrijken van die termijn staakt.
3.
Aanbieders die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het Unierecht voor financiële diensten, bewaren de technische documentatie als onderdeel van de documentatie die bewaard wordt krachtens het desbetreffende Unierecht inzake financiële diensten.
```

### eu-ai-act-regulation-2024-1689 p-aec36169b0562a76aa9daf1f (cited by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
Artikel 50
Transparantieverplichtingen voor aanbieders en gebruiksverantwoordelijken van bepaalde AI-systemen
1.
Aanbieders zorgen ervoor dat AI-systemen die voor directe interactie met natuurlijke personen zijn bedoeld, zodanig worden ontworpen en ontwikkeld dat de betrokken natuurlijke personen worden geïnformeerd dat zij interageren met een AI-systeem, tenzij dit duidelijk is vanuit het oogpunt van een normaal geïnformeerde en redelijk omzichtige en oplettende natuurlijke persoon, rekening houdend met de omstandigheden en de gebruikscontext. Deze verplichting is niet van toepassing op bij wet toegestane AI-systemen voor het opsporen, voorkomen, onderzoeken of vervolgen van strafbare feiten, met inachtneming van passende waarborgen voor de rechten en vrijheden van derden, tenzij die systemen voor het publiek beschikbaar zijn om een strafbaar feit te melden.
2.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren, zorgen ervoor dat de outputs van het AI-systeem worden gemarkeerd in een machineleesbaar formaat en detecteerbaar zijn als kunstmatig gegenereerd of gemanipuleerd. Aanbieders zorgen ervoor dat hun technische oplossingen doeltreffend, interoperabel, robuust en betrouwbaar zijn voor zover dat technisch haalbaar is, rekening houdend met de specifieke kenmerken en beperkingen van de verschillende soorten content, de uitvoeringskosten en de algemeen erkende stand van de techniek, zoals tot uiting kan komen in relevante technische normen. Deze verplichting is niet van toepassing voor zover de AI-systemen een ondersteunende functie voor standaardbewerking vervullen of de door de gebruiksverantwoordelijke of de semantiek daarvan verstrekte inputdata niet substantieel wijzigen, of wanneer het bij wet is toegestaan strafbare feiten op te sporen, te voorkomen, te onderzoeken of te vervolgen.
3.
Gebruiksverantwoordelijken van een systeem voor het herkennen van emoties of een systeem voor biometrische categorisering informeren de daaraan blootgestelde natuurlijke personen over de werking van het systeem en verwerken de persoonsgegevens in overeenstemming met Verordening (EU) 2016/679, Verordening (EU) 2018/1725 en Richtlijn (EU) 2016/680, indien van toepassing. Deze verplichting is niet van toepassing op voor biometrische categorisering en emotieherkenning gebruikte AI-systemen, die bij wet zijn toegestaan om strafbare feiten op te sporen, te voorkomen of te onderzoeken, met inachtneming van passende waarborgen voor de rechten en vrijheden van derden en overeenkomstig het Unierecht.
4.
Gebruiksverantwoordelijken van een AI-systeem dat beeld-, audio- of videocontent genereert of bewerkt die een deepfake vormt, maken bekend dat de content kunstmatig is gegenereerd of gemanipuleerd. Deze verplichting geldt niet wanneer het gebruik bij wet is toegestaan om strafbare feiten op te sporen, te voorkomen, te onderzoeken of te vervolgen. Wanneer de content deel uitmaakt van een kennelijk artistiek, creatief, satirisch, fictief of analoog werk of programma, zijn de transparantieverplichtingen van dit lid beperkt tot de openbaarmaking van het bestaan van dergelijke gegenereerde of bewerkte content op een passende wijze die de weergave of het genot van het werk niet belemmert.
Gebruiksverantwoordelijken van een AI-systeem dat tekst genereert of bewerkt die wordt gepubliceerd om het publiek te informeren over aangelegenheden van algemeen belang, maken bekend dat de tekst kunstmatig is gegenereerd of bewerkt. Deze verplichting is echter niet van toepassing wanneer het gebruik bij wet is toegestaan om strafbare feiten op te sporen, te voorkomen, te onderzoeken of te vervolgen of wanneer de door AI gegenereerde content een proces van menselijke toetsing of redactionele controle heeft ondergaan en wanneer een natuurlijke of rechtspersoon redactionele verantwoordelijkheid draagt voor de bekendmaking van de content.
5.
De in de leden 1 tot en met 4 bedoelde informatie wordt uiterlijk op het moment van de eerste interactie of blootstelling op duidelijke en te onderscheiden wijze aan de betrokken natuurlijke personen verstrekt. De informatie moet aan de toepasselijke toegankelijkheidseisen voldoen.
6.
De leden 1 tot en met 4 laten de voorschriften en verplichtingen van hoofdstuk III onverlet en doen geen afbreuk aan andere transparantieverplichtingen die zijn vastgelegd in het Unierecht of het nationale recht voor gebruiksverantwoordelijken van AI-systemen.
▼M1
7.
De Commissie stimuleert en faciliteert de opstelling van praktijkcodes op het niveau van de Unie om de doeltreffende uitvoering van de verplichtingen met betrekking tot het opsporen, markeren en labelen van kunstmatig gegenereerde of gemanipuleerde content te vergemakkelijken. De Commissie, die zoveel mogelijk rekening houdt met het advies van de AI-board, beoordeelt of de naleving van die praktijkcodes toereikend is om te voldoen aan de in de leden 2 en 4 van dit artikel bedoelde verplichtingen, overeenkomstig de in artikel 56, lid 6, uiteengezette procedure. Indien zij de praktijkcode ontoereikend acht, kan de Commissie overeenkomstig de onderzoeksprocedure van artikel 98, lid 2, een uitvoeringshandeling vaststellen waarin gemeenschappelijke regels voor de uitvoering van die verplichtingen worden gespecificeerd.
▼B
HOOFDSTUK V
```

### eu-ai-act-regulation-2024-1689 p-518476543e71a9381f1ab7f2 (context by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
AI-MODELLEN VOOR ALGEMENE DOELEINDEN
AFDELING 1
Classificatieregels
```

### eu-ai-act-regulation-2024-1689 p-83059fe26d5bf1956c357bfb (context by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
„in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een AI-systeem of een AI-model voor algemene doeleinden;
10)
„op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een AI-systeem of een AI-model voor algemene doeleinden met het oog op distributie of gebruik op de markt van de Unie;
11)
„in gebruik stellen”: de directe levering van een AI-systeem aan de gebruiksverantwoordelijke voor het eerste gebruik of voor eigen gebruik in de Unie voor het beoogde doel;
12)
„beoogd doel”: het gebruik waarvoor een AI-systeem door de aanbieder is bedoeld, met inbegrip van de specifieke context en voorwaarden van het gebruik, zoals gespecificeerd in de informatie die door de aanbieder in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt;
13)
„redelijkerwijs te voorzien misbruik”: het gebruik van een AI-systeem op een wijze die niet in overeenstemming is met het beoogde doel, maar die kan voortvloeien uit redelijkerwijs te voorzien menselijk gedrag of redelijkerwijs te voorziene interactie met andere systemen, waaronder andere AI-systemen;
▼M1
14)
„veiligheidscomponent”: een component van een product of van een AI-systeem die een veiligheidsfunctie voor dat product of AI-systeem vervult of waarvan het falen of gebrekkig functioneren de gezondheid en veiligheid van personen of eigendom in gevaar brengt; voor de toepassing van deze definitie vervult een component een veiligheidsfunctie wanneer het beoogde doel ervan is om risico’s voor de gezondheid en veiligheid van personen of eigendom te voorkomen of te beperken;
▼M1
14 bis)
„micro-, kleine en middelgrote onderneming” of „kmo”: een kleine, middelgrote of micro-onderneming zoals gedefinieerd in artikel 2 van de bijlage bij Aanbeveling 2003/361/EG;
14 ter)
„kleine midcaponderneming”: een kleine midcaponderneming zoals gedefinieerd in punt 2 van de bijlage bij Aanbeveling (EU) 2025/1099 van de Commissie;
▼B
15)
„gebruiksinstructies”: de door de aanbieder verstrekte informatie om de gebruiksverantwoordelijke te informeren over met name het beoogde doel en juiste gebruik van een AI-systeem;
```

### eu-ai-act-regulation-2024-1689 p-a69254c723e2e48d596e50cb (context by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
maatregelen ter ondersteuning van innovatie, met bijzondere nadruk op kleine midcapondernemingen en kleine en middelgrote ondernemingen, waaronder start-ups.
▼B
```

### eu-ai-act-regulation-2024-1689 p-4c42de263b20eef7e80a0c15 (cited by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
13. Verordening (EG) nr. 300/2008 van het Europees Parlement en de Raad van 11 maart 2008 inzake gemeenschappelijke regels op het gebied van de beveiliging van de burgerluchtvaart en tot intrekking van Verordening (EG) nr. 2320/2002 (PB L 97 van 9.4.2008, blz. 72)
14. Verordening (EU) nr. 168/2013 van het Europees Parlement en de Raad van 15 januari 2013 betreffende de goedkeuring van en het markttoezicht op twee- of driewielige voertuigen en vierwielers (PB L 60 van 2.3.2013, blz. 52)
15. Verordening (EU) nr. 167/2013 van het Europees Parlement en de Raad van 5 februari 2013 inzake de goedkeuring van en het markttoezicht op landbouw- en bosbouwvoertuigen (PB L 60 van 2.3.2013, blz. 1)
16. Richtlijn 2014/90/EU van het Europees Parlement en de Raad van 23 juli 2014 inzake uitrusting van zeeschepen en tot intrekking van Richtlijn 96/98/EG van de Raad (PB L 257 van 28.8.2014, blz. 146)
17. Richtlijn (EU) 2016/797 van het Europees Parlement en de Raad van 11 mei 2016 betreffende de interoperabiliteit van het spoorwegsysteem in de Europese Unie (PB L 138 van 26.5.2016, blz. 44)
18. Verordening (EU) 2018/858 van het Europees Parlement en de Raad van 30 mei 2018 betreffende de goedkeuring van en het markttoezicht op motorvoertuigen en aanhangwagens daarvan en systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd, tot wijziging van Verordeningen (EG) nr. 715/2007 en (EG) nr. 595/2009 en tot intrekking van Richtlijn 2007/46/EG (PB L 151 van 14.6.2018, blz. 1)
19. Verordening (EU) 2019/2144 van het Europees Parlement en de Raad van 27 november 2019 betreffende de voorschriften voor de typegoedkeuring van motorvoertuigen en aanhangwagens daarvan en van systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd wat de algemene veiligheid ervan en de bescherming van de inzittenden van voertuigen en kwetsbare weggebruikers betreft, tot wijziging van Verordening (EU) 2018/858 van het Europees Parlement en de Raad en tot intrekking van de Verordeningen (EG) nr. 78/2009, (EG) nr. 79/2009 en (EG) nr. 661/2009 van het Europees Parlement en de Raad en de Verordeningen (EG) nr. 631/2009, (EU) nr. 406/2010, (EU) nr. 672/2010, (EU) nr. 1003/2010, (EU) nr. 1005/2010, (EU) nr. 1008/2010, (EU) nr. 1009/2010, (EU) nr. 19/2011, (EU) nr. 109/2011, (EU) nr. 458/2011, (EU) nr. 65/2012, (EU) nr. 130/2012, (EU) nr. 347/2012, (EU) nr. 351/2012, (EU) nr. 1230/2012 en (EU) 2015/166 van de Commissie (PB L 325 van 16.12.2019, blz. 1)
20. Verordening (EU) 2018/1139 van het Europees Parlement en de Raad van 4 juli 2018 inzake gemeenschappelijke regels op het gebied van burgerluchtvaart en tot oprichting van een Agentschap van de Europese Unie voor de veiligheid van de luchtvaart, en tot wijziging van de Verordeningen (EG) nr. 2111/2005, (EG) nr. 1008/2008, (EU) nr. 996/2010, (EU) nr. 376/2014 en de Richtlijnen 2014/30/EU en 2014/53/EU van het Europees Parlement en de Raad, en tot intrekking van de Verordeningen (EG) nr. 552/2004 en (EG) nr. 216/2008 van het Europees Parlement en de Raad en Verordening (EEG) nr. 3922/91 van de Raad (PB L 212 van 22.8.2018, blz. 1), voor zover het gaat om het ontwerp, de productie en het in de handel brengen van luchtvaartuigen als bedoeld in artikel 2, lid 1, punten a) en b), wat betreft onbemande luchtvaartuigen, en hun motoren, propellers, onderdelen en apparatuur om het luchtvaartuig op afstand te besturen.
▼M1
21. Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad (PB L 165 van 29.6.2023, blz. 1, ELI: http://data.europa.eu/eli/reg/2023/1230/oj).
▼B
BIJLAGE II
Lijst van in artikel 5, lid 1, eerste alinea, punt h), iii), bedoelde strafbare feiten
Strafbare feiten als bedoeld in artikel 5, lid 1, eerste alinea, punt e), iii):
—
terrorisme,
—
mensenhandel,
—
seksuele uitbuiting van kinderen en kinderpornografie,
```

### eu-ai-act-regulation-2024-1689 p-a6f60ca74e8f210cb43997ed (context by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
—
illegale handel in verdovende middelen of psychotrope stoffen,
—
illegale handel in wapens, munitie of explosieven,
—
moord, zware mishandeling,
—
illegale handel in menselijke organen of weefsels,
—
illegale handel in nucleaire of radioactieve stoffen,
—
ontvoering, wederrechtelijke vrijheidsberoving of gijzeling,
—
misdrijven die onder de rechtsmacht van het Internationaal Strafhof vallen,
—
kaping van vliegtuigen of schepen,
—
verkrachting,
—
milieucriminaliteit,
```

### eu-ai-act-regulation-2024-1689 p-b900341a13885d6cf72fabab (context by lk-a33e45bd-bd6d-44dd-9267-750e607f9105)

```text
Artikel 25
Verantwoordelijkheden in de AI-waardeketen
1.
In de volgende omstandigheden wordt een distributeur, importeur, gebruiksverantwoordelijke of derde voor de toepassing van deze verordening beschouwd als een aanbieder van een AI-systeem met een hoog risico en is hij onderworpen aan de verplichtingen van de aanbieder uit hoofde van artikel 16:
a)
hij zet zijn naam of merk op een AI-systeem met een hoog risico dat reeds in de handel is gebracht of in gebruik is gesteld, onverminderd contractuele regelingen waarin wordt bepaald dat de verplichtingen anders worden toegewezen;
b)
hij brengt een substantiële wijziging aan in een AI-systeem met een hoog risico dat reeds in de handel is gebracht of reeds in gebruik is gesteld op zodanige wijze dat het systeem een AI-systeem met een hoog risico blijft op grond van artikel 6;
c)
hij wijzigt het beoogde doel van een AI-systeem, met inbegrip van een AI-systeem voor algemene doeleinden, dat niet als een systeem met een hoog risico is geclassificeerd en reeds in de handel is gebracht of in gebruik is gesteld, op zodanige wijze dat het betrokken AI-systeem een AI-systeem met een hoog risico overeenkomstig artikel 6 wordt.
▼M1
2.
Wanneer sprake is van de in lid 1 bedoelde omstandigheden, wordt de aanbieder die het AI-systeem voor het eerst in de handel heeft gebracht of in gebruik heeft gesteld, niet langer beschouwd als aanbieder van dat specifieke AI-systeem voor de toepassing van deze verordening.
Die oorspronkelijke aanbieder werkt nauw samen met nieuwe aanbieders, stelt de nodige informatie beschikbaar en verstrekt de redelijkerwijs verwachte technische toegang en andere bijstand die nodig zijn om te voldoen aan de verplichtingen van deze verordening, met name wat betreft de naleving van de conformiteitsbeoordeling van AI-systemen met een hoog risico.
De in de tweede alinea vastgestelde verplichting omvat met name, indien relevant voor de daarin vermelde doeleinden, het volgende:
a)
het beschikbaar stellen van technische documentatie die toereikend is om de naleving van de vereisten van artikel 16 te beoordelen;
b)
het informeren van de nieuwe aanbieders over bekende beperkingen en potentiële fouten; en
c)
```

### eu-ai-act-regulation-2024-1689 p-719d45e30cefe37736a8ab6f (context by lk-ac1b2c4f-2892-4c80-a69b-38dc392ce8d1)

```text
Artikel 74
Markttoezicht op en controle van AI-systemen op de markt van de Unie
1.
Verordening (EU) 2019/1020 is van toepassing op AI-systemen die onder deze verordening vallen. Ten behoeve van de doeltreffende handhaving van deze verordening geldt echter het volgende:
a)
verwijzingen naar een marktdeelnemer krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle in artikel 2, lid 1, van deze verordening geïdentificeerde operators;
b)
verwijzingen naar een product krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle AI-systemen die binnen het toepassingsgebied van deze verordening vallen.
2.
In het kader van hun rapportageverplichtingen krachtens artikel 34, lid 4, van Verordening (EU) 2019/1020 brengen de markttoezichtautoriteiten jaarlijks aan de Commissie en de bevoegde nationale mededingingsautoriteiten verslag uit over alle informatie die in het kader van markttoezichtactiviteiten is verkregen en die van belang kan zijn voor de toepassing van het Unierecht inzake mededingingsregels. Daarnaast brengen zij de Commissie jaarlijks verslag uit over het gebruik van verboden praktijken in de loop van dat jaar en over de maatregelen die genomen zijn.
3.
Voor AI-systemen met een hoog risico met betrekking tot producten waarop de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, is voor de toepassing van deze verordening de markttoezichtautoriteit de autoriteit die verantwoordelijk is voor markttoezichtactiviteiten uit hoofde van die rechtshandelingen.
In afwijking van de eerste alinea kunnen de lidstaten in passende omstandigheden een andere relevante autoriteit aanwijzen om als markttoezichtautoriteit op te treden, mits zij zorgen voor coördinatie met de relevante sectorale markttoezichtautoriteiten die verantwoordelijk zijn voor de handhaving van de in bijlage I vermelde harmonisatiewetgeving van de Unie.
4.
De in de artikelen 79 tot en met 83 van deze verordening bedoelde procedures zijn niet van toepassing op AI-systemen die verband houden met producten waarop in de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, indien de betrokken rechtshandelingen reeds voorzien in procedures die een gelijkwaardig niveau van bescherming waarborgen en hetzelfde doel hebben. In dergelijke gevallen zijn in plaats daarvan de betrokken sectorale procedures van toepassing.
5.
Onverminderd de bevoegdheden van markttoezichtautoriteiten krachtens artikel 14 van Verordening (EU) 2019/1020 kunnen markttoezichtautoriteiten met het oog op de doeltreffende handhaving van deze verordening de in artikel 14, lid 4, punten d) en j), van die verordening bedoelde bevoegdheden naargelang van het geval op afstand uitoefenen.
6.
Voor AI-systemen met een hoog risico die in de handel worden gebracht, in gebruik worden gesteld of worden gebruikt door financiële instellingen die onder het Unierecht inzake financiële diensten vallen, is de markttoezichtautoriteit voor de toepassing van deze verordening de relevante nationale autoriteit die verantwoordelijk is voor het financiële toezicht op die instellingen krachtens die wetgeving, voor zover het in de handel brengen, in gebruik stellen of gebruik van het AI-systeem rechtstreeks verband houdt met de verlening van die financiële diensten.
7.
```

### eu-ai-act-regulation-2024-1689 p-258688cd1d4c680f9b26d004 (cited by lk-ac1b2c4f-2892-4c80-a69b-38dc392ce8d1)

```text
In afwijking van lid 6 kan in gerechtvaardigde omstandigheden en op voorwaarde dat er coördinatie wordt gewaarborgd, een andere relevante autoriteit door de lidstaat als markttoezichtautoriteit worden aangewezen voor de toepassing van deze verordening.
Nationale markttoezichtautoriteiten die toezicht houden op gereglementeerde kredietinstellingen die onder Richtlijn 2013/36/EU vallen en die deelnemen aan het bij Verordening (EU) nr. 1024/2013 ingestelde gemeenschappelijk toezichtsmechanisme, moeten onverwijld bij de Europese Centrale Bank alle informatie melden die zij bij hun markttoezichtactiviteiten hebben verkregen en die potentieel van belang kan zijn voor de in die verordening nader bepaalde prudentiële-toezichtstaken van de Europese Centrale Bank.
8.
Voor AI-systemen met een hoog risico die zijn vermeld in punt 1 van bijlage III, bij deze verordening, voor zover die systemen worden gebruikt voor rechtshandhavingsdoeleinden, grenstoezicht en rechtsbedeling en democratie, en voor AI-systemen met een hoog risico die zijn vermeld in de punten 6, 7 en 8 van bijlage III, bij deze verordening wijzen de lidstaten als markttoezichtautoriteiten voor de toepassing van deze verordening hetzij de bevoegde toezichthoudende autoriteiten voor gegevensbescherming krachtens Verordening (EU) 2016/679 of Richtlijn (EU) 2016/680 aan, hetzij een andere autoriteit die is aangewezen onder dezelfde voorwaarden van de artikelen 41 tot en met 44 van Richtlijn (EU) 2016/680. De markttoezichtactiviteiten mogen geenszins afbreuk doen aan de onafhankelijkheid van gerechtelijke instanties of anderszins afbreuk doen aan hun activiteiten wanneer zij optreden in hun gerechtelijke hoedanigheid.
9.
Indien instellingen, organen of instanties van de Unie binnen het toepassingsgebied van deze verordening vallen, treedt de Europese Toezichthouder voor gegevensbescherming als hun markttoezichtautoriteit op, behalve ten aanzien van het Hof van Justitie van de Europese Unie in zijn gerechtelijke hoedanigheid.
10.
De lidstaten faciliteren de coördinatie tussen krachtens deze verordening aangewezen markttoezichtautoriteiten en andere relevante nationale autoriteiten of instanties die toezicht houden op de toepassing van de in bijlage I vermelde harmonisatiewetgeving van de Unie of andere Unieregels, die mogelijk relevant kunnen zijn voor de in bijlage III vermelde AI-systemen met een hoog risico.
11.
Markttoezichtautoriteiten en de Commissie kunnen gezamenlijke activiteiten, waaronder gezamenlijke onderzoeken, voorstellen die door markttoezichtautoriteiten alleen of gezamenlijk met de Commissie moeten worden uitgevoerd, met als doel de naleving te bevorderen, niet-naleving vast te stellen, bewustmaking of richtsnoeren met betrekking tot deze verordening te verstrekken over specifieke categorieën AI-systemen met een hoog risico die in twee of meer lidstaten een ernstig risico blijken te vormen, overeenkomstig artikel 9 van Verordening (EU) 2019/1020. Het AI-bureau draagt zorg voor coördinerende ondersteuning van gezamenlijke onderzoeken.
12.
Onverminderd de bevoegdheden krachtens Verordening (EU) 2019/1020, en voor zover relevant en beperkt tot wat nodig is om hun taken uit te voeren, verlenen aanbieders de markttoezichtautoriteiten volledige toegang tot de documentatie en tot de datasets voor het trainen, valideren en testen die worden gebruikt voor de ontwikkeling van AI-systemen met een hoog risico, onder meer, in voorkomend geval en met inachtneming van beveiligingswaarborgen, via applicatieprogramma-interfaces („API’s”) of andere relevante technische middelen en instrumenten die toegang op afstand mogelijk maken.
13.
Markttoezichtautoriteiten wordt toegang tot de broncode van het AI-systeem met een hoog risico verleend op een met redenen omkleed verzoek en uitsluitend als aan beide onderstaande voorwaarden wordt voldaan:
a)
toegang tot de broncode is noodzakelijk om te beoordelen of een AI-systeem met een hoog risico overeenstemt met de voorschriften van afdeling 2 van hoofdstuk III, en
b)
de test- of auditprocedures en verificaties op basis van de door de aanbieder verstrekte gegevens en documentatie zijn uitgeput of ontoereikend gebleken.
14.
De door de markttoezichtautoriteiten verkregen informatie of documentatie worden verwerkt overeenkomstig de in artikel 78 vastgelegde vertrouwelijkheidsverplichtingen.
```

### eu-ai-act-regulation-2024-1689 p-47bee2b7107ca9cea49bfb56 (context by lk-ac1b2c4f-2892-4c80-a69b-38dc392ce8d1)

```text
Artikel 75
▼M1
Markttoezicht en controle van AI-systemen en wederzijdse bijstand
1.
Het AI-bureau is exclusief bevoegd voor het toezicht op en de handhaving van de verplichtingen uit hoofde van deze verordening met betrekking tot de volgende AI-systemen:
a)
AI-systemen die gebaseerd zijn op AI-modellen voor algemene doeleinden wanneer het model en het systeem door dezelfde aanbieder zijn ontwikkeld, of door aanbieders die deel uitmaken van dezelfde onderneming als die aanbieder, met uitzondering van:
i)
AI-systemen die verband houden met producten die onder de in bijlage I vermelde harmonisatiewetgeving van de Unie vallen;
ii)
AI-systemen zoals bedoeld in bijlage III, punt 2;
iii)
AI-systemen die worden aangeboden door rechtshandhavingsinstanties, grensbeheerautoriteiten en financiële instellingen, voor zover die AI-systemen onder artikel 74, lid 6, vallen; en
iv)
AI-systemen zoals bedoeld in bijlage III, punt 8, wat betreft de rechtsbedeling;
b)
AI-systemen die een overeenkomstig Verordening (EU) 2022/2065 aangewezen zeer groot onlineplatform of zeer grote onlinezoekmachine vormen of daarin zijn geïntegreerd.
De exclusieve bevoegdheid zoals bedoeld in de eerste alinea is van toepassing op de aanbieders van die systemen. Zij is alleen op de gebruiksverantwoordelijken van die systemen van toepassing wanneer zij ook de aanbieder zijn of deel uitmaken van dezelfde onderneming als de aanbieder.
▼M1
1 bis.
```

